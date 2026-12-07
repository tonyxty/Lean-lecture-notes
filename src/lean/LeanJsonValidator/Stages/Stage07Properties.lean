import Lean.Data.Json.Elab
import LeanJsonValidator.Stages.Stage06Variants
import LeanJsonValidator.Stages.Stage04Schema

namespace LeanJsonValidator.Stage07

open LeanJsonValidator.Stage03

-- ANCHOR: schema
mutual
  /-- A closed description of a JSON shape. -/
  inductive Schema : Type where
    | null : Schema
    | boolean : Schema
    | string : Schema
    | natural : Schema
    | object : ObjectSchema → Schema
    | variant : UnionSchema → Schema
    | stringWithProperty (property : String → Bool) : Schema
    | naturalWithProperty (property : Nat → Bool) : Schema

  /-- Required object fields, each paired with the schema for its value. -/
  inductive ObjectSchema : Type where
    | empty : ObjectSchema
    | field : String → Schema → ObjectSchema → ObjectSchema

  /-- Tagged alternatives, each paired with the schema for its payload. -/
  inductive UnionSchema : Type where
    | empty : UnionSchema
    | alternative : String → Schema → UnionSchema → UnionSchema
end

mutual
  /-- The Lean type constructed by successful validation of a schema. -/
  def Schema.interpret : Schema → Type
    | .null => Unit
    | .boolean => Bool
    | .string => String
    | .natural => Nat
    | .object fields => fields.interpret
    | .variant alternatives => alternatives.interpret
    | .stringWithProperty property => { value : String // property value }
    | .naturalWithProperty property => { value : Nat // property value }

  /-- The nested-product type constructed by successful validation of object fields. -/
  def ObjectSchema.interpret : ObjectSchema → Type
    | .empty => Unit
    | .field _ schema rest => schema.interpret × rest.interpret

  /-- The nested-sum type constructed by successful validation of variants. -/
  def UnionSchema.interpret : UnionSchema → Type
    | .empty => Empty
    | .alternative _ schema rest => schema.interpret ⊕ rest.interpret
end
-- ANCHOR_END: schema

/-- The declared JSON object keys of an object schema. -/
def ObjectSchema.keys : ObjectSchema → List String
  | .empty => []
  | .field key _ rest => key :: rest.keys

-- ANCHOR: compile
mutual
  /-- Decode the JSON value in the current `ValidateM` context according to a schema. -/
  def compile (schema : Schema) : ValidateM schema.interpret := do
    match schema with
    | .null =>
      let json ← read
      match json with
      | .null => pure ()
      | _ => failure
    | .boolean => LeanJsonValidator.Stage04.liftDecode fun json => json.getBool?
    | .string => LeanJsonValidator.Stage04.liftDecode fun json => json.getStr?
    | .natural => LeanJsonValidator.Stage04.liftDecode fun json => json.getNat?
    | .object fields =>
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
    | .stringWithProperty property =>
      let value ← LeanJsonValidator.Stage04.liftDecode fun json => json.getStr?
      if valid : property value then
        pure ⟨value, valid⟩
      else
        failure
    | .naturalWithProperty property =>
      let value ← LeanJsonValidator.Stage04.liftDecode fun json => json.getNat?
      if valid : property value then
        pure ⟨value, valid⟩
      else
        failure

  /-- Decode each required object field in declaration order. -/
  def compileFields (object : Std.TreeMap.Raw String Lean.Json)
      (fields : ObjectSchema) : ValidateM fields.interpret :=
    match fields with
    | .empty => pure ()
    | .field key schema rest => do
      let value ← valueAtKey object key
      let fieldValue ← validate value (compile schema)
      let restValues ← compileFields object rest
      pure (fieldValue, restValues)

  /-- Decode the payload for the alternative selected by a variant tag. -/
  def compileVariant (tag : String) (payload : Lean.Json)
      (alternatives : UnionSchema) : ValidateM alternatives.interpret :=
    match alternatives with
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

def arrivalDay : Schema :=
  .variant <| .alternative "friday" .null <|
    .alternative "saturday" .null .empty

def mealChoice : Schema :=
  .variant <| .alternative "standard" .null <|
    .alternative "vegetarian" .null <|
      .alternative "vegan" .null .empty

def onSiteInfo : Schema :=
  .object <| .field "arrival" arrivalDay <| .field "meals" mealChoice .empty

def attendance : Schema :=
  .variant <| .alternative "remote" .string <|
    .alternative "onSite" onSiteInfo .empty

-- ANCHOR: refined-attendee
def nonemptyString (value : String) : Bool :=
  value != ""

def adultAge (value : Nat) : Bool :=
  decide (18 ≤ value)

def refinedAttendee : Schema :=
  .object <| .field "name" (.stringWithProperty nonemptyString) <|
    .field "age" (.naturalWithProperty adultAge) .empty

def refinedAttendeeJson : Lean.Json :=
  json% { name : "Ada", age : 37 }

def refinedAttendeeValue :
    { value : String // nonemptyString value } ×
      ({ value : Nat // adultAge value } × Unit) :=
  (⟨"Ada", by native_decide⟩, (⟨37, by native_decide⟩, ()))

def validRefinedAttendeeWithValue (json : Lean.Json)
    (expected : { value : String // nonemptyString value } ×
      ({ value : Nat // adultAge value } × Unit)) : Bool :=
  match runValidateM (compile refinedAttendee) json with
  | none => false
  | some value =>
    let actual : { value : String // nonemptyString value } ×
        ({ value : Nat // adultAge value } × Unit) := by
      simp only [refinedAttendee, Schema.interpret, ObjectSchema.interpret] at value
      exact value
    actual.1.val == expected.1.val && actual.2.1.val == expected.2.1.val

example : validRefinedAttendeeWithValue refinedAttendeeJson refinedAttendeeValue = true := by
  native_decide

def emptyNameRefinedAttendee : Lean.Json :=
  json% { name : "", age : 37 }

example : (runValidateM (compile refinedAttendee) emptyNameRefinedAttendee).isNone = true := by
  native_decide

def underageRefinedAttendee : Lean.Json :=
  json% { name : "Ada", age : 17 }
-- ANCHOR_END: refined-attendee

example : (runValidateM (compile refinedAttendee) underageRefinedAttendee).isNone = true := by
  native_decide

end LeanJsonValidator.Stage07
