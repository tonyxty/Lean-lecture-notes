import Lean.Data.Json.Elab

namespace LeanJsonValidator.AppendixIndexedSchema

/-- A computation that reads one JSON value and may fail. -/
abbrev ValidateM (α : Type) := OptionT (ReaderM Lean.Json) α

/-- Run a JSON validator on a concrete JSON value. -/
def runValidateM {α : Type} (validator : ValidateM α) (json : Lean.Json) : Option α :=
  validator.run json

/-- Run a nested validator with a different JSON value as its input. -/
def validate {α : Type} (json : Lean.Json) (validator : ValidateM α) : ValidateM α :=
  withReader (fun _ => json) validator

/-- Lift one of Lean's primitive JSON decoders into `ValidateM`. -/
def liftDecode {ε α : Type} (decode : Lean.Json → Except ε α) : ValidateM α := do
  let json ← read
  match decode json with
  | .ok value => pure value
  | .error _ => failure

/-- Check that an object has no keys outside the schema declaration. -/
def objectHasOnly (object : Std.TreeMap.Raw String Lean.Json) (keys : List String) : Bool :=
  object.foldl (init := true) fun valid key _ => valid && keys.contains key

/-- Read a required field from a JSON object. -/
def valueAtKey (object : Std.TreeMap.Raw String Lean.Json) (key : String) : ValidateM Lean.Json :=
  OptionT.mk <| pure (object.get? key)

/-- Decode the closed `{ "tag", "payload" }` representation used by variants. -/
def tagAndPayload : ValidateM (String × Lean.Json) := do
  let json ← read
  match json with
  | .obj object =>
    if objectHasOnly object ["tag", "payload"] then
      let tagJson ← valueAtKey object "tag"
      let payload ← valueAtKey object "payload"
      match tagJson with
      | .str tag => pure (tag, payload)
      | _ => failure
    else
      failure
  | _ => failure

-- ANCHOR: schema
mutual
  /-- A JSON schema indexed by the Lean value constructed on successful validation. -/
  inductive Schema : Type → Type 1 where
    | null : Schema Unit
    | boolean : Schema Bool
    | string : Schema String
    | natural : Schema Nat
    | array {α : Type} : Schema α → Schema (List α)
    | object {α : Type} : ObjectSchema α → Schema α
    | variant {α : Type} : UnionSchema α → Schema α
    | refine {α : Type} (schema : Schema α) (property : α → Bool) :
        Schema { value : α // property value }
    | map {α β : Type} (schema : Schema α) (build : α → β) : Schema β

  /-- Required object fields whose result type is a nested product. -/
  inductive ObjectSchema : Type → Type 1 where
    | empty : ObjectSchema Unit
    | field {α β : Type} : String → Schema α → ObjectSchema β → ObjectSchema (α × β)

  /-- Tagged alternatives whose result type is a nested sum. -/
  inductive UnionSchema : Type → Type 1 where
    | empty : UnionSchema Empty
    | alternative {α β : Type} : String → Schema α → UnionSchema β → UnionSchema (α ⊕ β)
end
-- ANCHOR_END: schema

-- ANCHOR: object-and-union
#print ObjectSchema

#print UnionSchema
-- ANCHOR_END: object-and-union

/-- The declared JSON keys of an object schema. -/
def ObjectSchema.keys {α : Type} : ObjectSchema α → List String
  | .empty => []
  | .field key _ rest => key :: rest.keys

-- ANCHOR: compile
mutual
  /-- Compile a schema into a validator that constructs its indexed Lean value. -/
  def compile {α : Type} : (schema : Schema α) → ValidateM α
    | .null => do
      let json ← read
      match json with
      | .null => pure ()
      | _ => failure
    | .boolean => liftDecode fun json => json.getBool?
    | .string => liftDecode fun json => json.getStr?
    | .natural => liftDecode fun json => json.getNat?
    | .array itemSchema => do
      let json ← read
      match json with
      | .arr items => items.toList.mapM fun item => validate item (compile itemSchema)
      | _ => failure
    | .object fields => do
      let json ← read
      match json with
      | .obj object =>
        if objectHasOnly object fields.keys then
          compileFields object fields
        else
          failure
      | _ => failure
    | .variant alternatives => do
      let (tag, payload) ← tagAndPayload
      compileVariant tag payload alternatives
    | .refine schema property => do
      let value ← compile schema
      if valid : property value then
        pure ⟨value, valid⟩
      else
        failure
    | .map schema build => build <$> compile schema

  /-- Compile every required field in declaration order. -/
  def compileFields {α : Type} (object : Std.TreeMap.Raw String Lean.Json) :
      (fields : ObjectSchema α) → ValidateM α
    | .empty => pure ()
    | .field key schema rest => do
      let json ← valueAtKey object key
      let value ← validate json (compile schema)
      let restValues ← compileFields object rest
      pure (value, restValues)

  /-- Compile the payload selected by a variant tag. -/
  def compileVariant {α : Type} (tag : String) (payload : Lean.Json) :
      (alternatives : UnionSchema α) → ValidateM α
    | .empty => failure
    | .alternative expectedTag schema rest =>
      if tag == expectedTag then do
        let value ← validate payload (compile schema)
        pure (.inl value)
      else do
        let restValue ← compileVariant tag payload rest
        pure (.inr restValue)
end
-- ANCHOR_END: compile

inductive ArrivalDay : Type where
  | friday
  | saturday
deriving DecidableEq, Repr

inductive MealChoice : Type where
  | standard
  | vegetarian
  | vegan
deriving DecidableEq, Repr

inductive Session : Type where
  | foundations
  | dependentTypes
  | automation
deriving DecidableEq, Repr

inductive Attendance : Type where
  | remote
  | onSite (arrival : ArrivalDay) (meals : MealChoice)
deriving DecidableEq, Repr

structure Registration where
  name : String
  email : String
  attendance : Attendance
  sessions : List Session
deriving DecidableEq, Repr

/-- Decode an arrival day, constructing the inductive rather than returning a sum. -/
def arrivalDay : Schema ArrivalDay :=
  .map
    (.variant <| .alternative "friday" .null <|
      .alternative "saturday" .null .empty)
    fun
      | .inl _ => .friday
      | .inr (.inl _) => .saturday
      | .inr (.inr impossible) => nomatch impossible

/-- Decode a meal choice, constructing the inductive rather than returning a sum. -/
def mealChoice : Schema MealChoice :=
  .map
    (.variant <| .alternative "standard" .null <|
      .alternative "vegetarian" .null <|
        .alternative "vegan" .null .empty)
    fun
      | .inl _ => .standard
      | .inr (.inl _) => .vegetarian
      | .inr (.inr (.inl _)) => .vegan
      | .inr (.inr (.inr impossible)) => nomatch impossible

/-- Decode a course session, constructing the inductive rather than returning a sum. -/
def session : Schema Session :=
  .map
    (.variant <| .alternative "foundations" .null <|
      .alternative "dependentTypes" .null <|
        .alternative "automation" .null .empty)
    fun
      | .inl _ => .foundations
      | .inr (.inl _) => .dependentTypes
      | .inr (.inr (.inl _)) => .automation
      | .inr (.inr (.inr impossible)) => nomatch impossible

/-- The object payload for the `onSite` attendance alternative. -/
def onSitePayload : Schema (ArrivalDay × (MealChoice × Unit)) :=
  .object <| .field "arrival" arrivalDay <| .field "meals" mealChoice .empty

-- ANCHOR: map-examples
/-- Decode attendance, constructing its inductive constructors with `map`. -/
def attendance : Schema Attendance :=
  .map
    (.variant <| .alternative "remote" .null <|
      .alternative "onSite" onSitePayload .empty)
    fun
      | .inl _ => .remote
      | .inr (.inl (arrival, (meals, ()))) => .onSite arrival meals
      | .inr (.inr impossible) => nomatch impossible

/-- Decode a complete registration, constructing the structure with `map`. -/
def registration : Schema Registration :=
  .map
    (.object <| .field "name" .string <| .field "email" .string <|
      .field "attendance" attendance <| .field "sessions" (.array session) .empty)
    fun (name, (email, (attendance, (sessions, ())))) =>
      { name, email, attendance, sessions }
-- ANCHOR_END: map-examples

def validOnSiteRegistration : Lean.Json :=
  json% {
    name : "Ada",
    email : "ada@example.edu",
    attendance : {
      tag : "onSite",
      payload : {
        arrival : { tag : "friday", payload : null },
        meals : { tag : "vegetarian", payload : null }
      }
    },
    sessions : [
      { tag : "foundations", payload : null },
      { tag : "dependentTypes", payload : null }
    ]
  }

def validOnSiteValue : Registration := {
  name := "Ada"
  email := "ada@example.edu"
  attendance := .onSite .friday .vegetarian
  sessions := [.foundations, .dependentTypes]
}

def validWithValue {α : Type} [DecidableEq α]
    (schema : Schema α) (json : Lean.Json) (expected : α) : Bool :=
  decide (runValidateM (compile schema) json = some expected)

example : validWithValue registration validOnSiteRegistration validOnSiteValue = true := by
  native_decide

def validRemoteRegistration : Lean.Json :=
  json% {
    name : "Grace",
    email : "grace@example.edu",
    attendance : { tag : "remote", payload : null },
    sessions : [{ tag : "automation", payload : null }]
  }

def validRemoteValue : Registration := {
  name := "Grace"
  email := "grace@example.edu"
  attendance := .remote
  sessions := [.automation]
}

example : validWithValue registration validRemoteRegistration validRemoteValue = true := by
  native_decide

def malformedRegistration : Lean.Json :=
  json% {
    name : "Ada",
    email : "ada@example.edu",
    attendance : {
      tag : "onSite",
      payload : {
        arrival : { tag : "friday", payload : null }
      }
    },
    sessions : [],
    nickname : "A"
  }

example : (runValidateM (compile registration) malformedRegistration).isNone = true := by
  native_decide

def nonemptyString (value : String) : Bool :=
  value != ""

/-- A refinement that works for every schema index, not only primitive schemas. -/
def nonemptyName : Schema { value : String // nonemptyString value } :=
  .refine .string nonemptyString

def validNonemptyName (json : Lean.Json) (expected : String) : Bool :=
  match runValidateM (compile nonemptyName) json with
  | some name => name.val == expected
  | none => false

example : validNonemptyName (json% "Ada") "Ada" = true := by
  native_decide

example : (runValidateM (compile nonemptyName) (json% "")).isNone = true := by
  native_decide

-- ANCHOR: refine-example
/-- A property over a complete decoded structure, demonstrating that `refine` is general. -/
def hasSessions (registration : Registration) : Bool :=
  registration.sessions != []

def registrationWithSessions : Schema { value : Registration // hasSessions value } :=
  .refine registration hasSessions
-- ANCHOR_END: refine-example

def validRegistrationWithSessions (json : Lean.Json) (expected : Registration) : Bool :=
  match runValidateM (compile registrationWithSessions) json with
  | some refinedRegistration => decide (refinedRegistration.val = expected)
  | none => false

example : validRegistrationWithSessions validOnSiteRegistration validOnSiteValue = true := by
  native_decide

def emptySessionsRegistration : Lean.Json :=
  json% {
    name : "Ada",
    email : "ada@example.edu",
    attendance : { tag : "remote", payload : null },
    sessions : []
  }

example : (runValidateM (compile registrationWithSessions) emptySessionsRegistration).isNone = true := by
  native_decide

end LeanJsonValidator.AppendixIndexedSchema
