import Lean

open Lean Elab Command Term Meta

namespace PipelineExamples.CoreObjects

-- ANCHOR: double-definition
def double (x : Nat) := x * 2
-- ANCHOR_END: double-definition

-- ANCHOR: syntax-definition
#print Lean.Syntax
-- ANCHOR_END: syntax-definition

-- ANCHOR: double-expression
elab "#showCoreExpr " t:term : command => do
  liftTermElabM do
    let e ← Term.elabTerm t none
    Term.synthesizeSyntheticMVarsNoPostponing
    let e ← instantiateMVars e
    logInfo m!"{repr e}"

#showCoreExpr fun (x : Nat) => x * 2
-- ANCHOR_END: double-expression

end PipelineExamples.CoreObjects
