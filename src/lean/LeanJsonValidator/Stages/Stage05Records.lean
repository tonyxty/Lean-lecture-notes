import Lean.Data.Json.Elab
import LeanJsonValidator.Stages.Stage03ValidateM
import LeanJsonValidator.Stages.Stage04Schema

namespace LeanJsonValidator.Stage05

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

  /-- Required object fields, each paired with the schema for its value. -/
  inductive ObjectSchema : Type where
    | empty : ObjectSchema
    | field : String → Schema → ObjectSchema → ObjectSchema
end

mutual
  /-- The Lean type constructed by successful validation of a schema. -/
  def Schema.interpret : Schema → Type
    | .null => Unit
    | .boolean => Bool
    | .string => String
    | .natural => Nat
    | .object fields => fields.interpret

  /-- The nested-product type constructed by successful validation of object fields. -/
  def ObjectSchema.interpret : ObjectSchema → Type
    | .empty => Unit
    | .field _ schema rest => schema.interpret × rest.interpret
end
-- ANCHOR_END: schema

-- ANCHOR: compile
/-- The declared JSON object keys of an object schema. -/
def ObjectSchema.keys : ObjectSchema → List String
  | .empty => []
  | .field key _ rest => key :: rest.keys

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
end
-- ANCHOR_END: compile

-- ANCHOR: person-info
def personInfo : Schema :=
  .object <| .field "name" .string <| .field "age" .natural .empty
-- ANCHOR_END: person-info

def ada : Lean.Json :=
  json% { name : "Ada", age : 37 }

def validWithValue (json : Lean.Json) (expected : String × (Nat × Unit)) : Bool :=
  match runValidateM (compile personInfo) json with
  | none => false
  | some value =>
    let actual : String × (Nat × Unit) := value
    actual == expected

example : validWithValue ada ("Ada", (37, ())) = true := by
  native_decide

-- ANCHOR: registration
def address : Schema :=
  .object <| .field "street" .string <| .field "city" .string <|
    .field "postalCode" .natural .empty

def registration : Schema :=
  .object <| .field "name" .string <| .field "email" .string <|
    .field "confirmed" .boolean <| .field "address" address .empty

def registrationJson : Lean.Json :=
  json% {
    name : "Ada Lovelace",
    email : "ada@example.edu",
    confirmed : true,
    address : {
      street : "12 St. James's Square",
      city : "London",
      postalCode : 10001
    }
  }

def registrationValue :
    String × (String × (Bool × ((String × (String × (Nat × Unit))) × Unit))) :=
  ("Ada Lovelace", ("ada@example.edu", (true,
    (("12 St. James's Square", ("London", (10001, ()))), ()))))
-- ANCHOR_END: registration

def validRegistrationWithValue (json : Lean.Json)
    (expected : String × (String × (Bool × ((String × (String × (Nat × Unit))) × Unit)))) :
    Bool :=
  match runValidateM (compile registration) json with
  | none => false
  | some actual =>
    let value : String × (String × (Bool × ((String × (String × (Nat × Unit))) × Unit))) := by
      simp only [registration, address, Schema.interpret, ObjectSchema.interpret] at actual
      exact actual
    value == expected

example : validRegistrationWithValue registrationJson registrationValue = true := by
  native_decide

end LeanJsonValidator.Stage05
