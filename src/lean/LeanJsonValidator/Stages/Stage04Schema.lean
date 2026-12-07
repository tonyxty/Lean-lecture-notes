import LeanJsonValidator.Stages.Stage03ValidateM

namespace LeanJsonValidator.Stage04

open LeanJsonValidator.Stage03

-- ANCHOR: schema
/-- A JSON shape together with the Lean value constructed when it verifies. -/
inductive Schema : Type → Type where
  | null : Schema Unit
  | boolean : Schema Bool
  | string : Schema String
  | natural : Schema Nat
-- ANCHOR_END: schema

-- ANCHOR: compile
def liftDecode {ε α : Type} (decode : Lean.Json → Except ε α) : ValidateM α := do
  let json ← read
  match decode json with
  | .ok value => pure value
  | .error _ => failure

/-- Decode the JSON value in the current `ValidateM` context according to a schema. -/
def compile {α : Type} (schema : Schema α) : ValidateM α := do
  match schema with
  | .null =>
    let json ← read
    match json with
    | .null => pure ()
    | _ => failure
  | .boolean => liftDecode fun json => json.getBool?
  | .string => liftDecode fun json => json.getStr?
  | .natural => liftDecode fun json => json.getNat?
-- ANCHOR_END: compile

end LeanJsonValidator.Stage04
