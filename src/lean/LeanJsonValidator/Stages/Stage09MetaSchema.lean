import Lean.Data.Json.Elab
import Lean.Elab.Command
import Lean.Elab.Deriving.FromToJson
import Lean.Elab.Term
import LeanJsonValidator.Stages.Stage08Arrays

namespace LeanJsonValidator.Stage09

open Lean Elab Command Meta
open LeanJsonValidator.Stage03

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
    | array : Schema → Schema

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
    | .array itemSchema => List itemSchema.interpret

  /-- The nested-product type constructed by successful validation of object fields. -/
  def ObjectSchema.interpret : ObjectSchema → Type
    | .empty => Unit
    | .field _ schema rest => schema.interpret × rest.interpret

  /-- The nested-sum type constructed by successful validation of variants. -/
  def UnionSchema.interpret : UnionSchema → Type
    | .empty => Empty
    | .alternative _ schema rest => schema.interpret ⊕ rest.interpret
end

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
    | .array itemSchema =>
      let json ← read
      match json with
      | .arr items => items.toList.mapM fun item => validate item (compile itemSchema)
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

-- ANCHOR: syntax
syntax "schemaFor " ident " as " ident : command
-- ANCHOR_END: syntax

def primitiveSchemaForField (structureStx : Syntax) (structureName fieldName : Name) :
    CommandElabM (String × TSyntax `term) := do
  let env ← getEnv
  let some fieldInfo := getFieldInfo? env structureName fieldName
    | throwErrorAt structureStx "could not inspect field `{fieldName}`"
  let fieldType ← liftTermElabM do
    let projection ← getConstInfo fieldInfo.projFn
    forallTelescope projection.type fun _ body => pure body
  let key := fieldName.getString!
  if fieldType.isConstOf ``String then
    return (key, ← `(term| .string))
  else if fieldType.isConstOf ``Nat then
    return (key, ← `(term| .natural))
  else if fieldType.isConstOf ``Bool then
    return (key, ← `(term| .boolean))
  else
    throwErrorAt structureStx
      "unsupported field type for `{fieldName}`; only String, Nat, and Bool are supported"

def objectFieldsTerm : List (String × TSyntax `term) → CommandElabM (TSyntax `term)
  | [] => `(term| .empty)
  | (key, schema) :: rest => do
    let restTerm ← objectFieldsTerm rest
    let keyTerm := Syntax.mkStrLit key
    `(term| .field $keyTerm $schema $restTerm)

-- ANCHOR: elab
elab "schemaFor " structureStx:ident " as " generatedName:ident : command => do
  let structureName ← resolveGlobalConstNoOverload structureStx
  let .inductInfo inductiveInfo ← getConstInfo structureName
    | throwErrorAt structureStx "`{structureName}` is not a structure"
  unless inductiveInfo.levelParams.isEmpty do
    throwErrorAt structureStx "universe-polymorphic structures are not supported"
  unless inductiveInfo.numParams == 0 && inductiveInfo.numIndices == 0 do
    throwErrorAt structureStx "parameterized structures are not supported"
  let env ← getEnv
  let some structureInfo := getStructureInfo? env structureName
    | throwErrorAt structureStx "`{structureName}` is not a structure"
  if structureInfo.fieldInfo.any (fun fieldInfo => fieldInfo.subobject?.isSome) then
    throwErrorAt structureStx "inherited or subobject fields are not supported"
  let fieldNames :=
    getStructureFieldsFlattened env structureName (includeSubobjectFields := false)
  let fields ← fieldNames.mapM (primitiveSchemaForField structureStx structureName)
  let fieldsTerm ← objectFieldsTerm fields.toList
  let schemaTerm ← `(term| .object $fieldsTerm)
  elabCommand (← `(command| def $generatedName : Schema := $schemaTerm))
-- ANCHOR_END: elab

-- ANCHOR: generated
structure GeneratedRegistration where
  name : String
  credits : Nat
  confirmed : Bool
deriving ToJson, FromJson

schemaFor GeneratedRegistration as generatedRegistrationSchema

#print generatedRegistrationSchema
-- ANCHOR_END: generated

-- ANCHOR: generated-value
def generatedRegistrationJson : Lean.Json :=
  json% { name : "Ada", credits : 4, confirmed : true }

def generatedRegistrationValue : String × (Nat × (Bool × Unit)) :=
  ("Ada", (4, (true, ())))

def validGeneratedRegistrationWithValue (json : Lean.Json)
    (expected : String × (Nat × (Bool × Unit))) : Bool :=
  match runValidateM (compile generatedRegistrationSchema) json with
  | none => false
  | some value =>
    let actual : String × (Nat × (Bool × Unit)) := by
      simp only [generatedRegistrationSchema, Schema.interpret, ObjectSchema.interpret] at value
      exact value
    actual == expected

example :
    validGeneratedRegistrationWithValue generatedRegistrationJson generatedRegistrationValue = true := by
  native_decide
-- ANCHOR_END: generated-value

def malformedGeneratedRegistration : Lean.Json :=
  json% { name : "Ada", credits : true, confirmed : true }

example : (runValidateM (compile generatedRegistrationSchema) malformedGeneratedRegistration).isNone = true := by
  native_decide

end LeanJsonValidator.Stage09
