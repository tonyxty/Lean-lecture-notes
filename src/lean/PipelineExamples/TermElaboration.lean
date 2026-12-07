import Lean

open Lean Elab Command Term Meta

namespace PipelineExamples.TermElaboration

-- ANCHOR: term-elaborator
#check Lean.Elab.Term.elabTerm
-- ANCHOR_END: term-elaborator

-- ANCHOR: checked-nat
elab "checkedNat " t:term : term => do
  Term.elabTermEnsuringType t (mkConst ``Nat)

#check checkedNat (1 + 2)

#eval checkedNat (1 + 2)
-- ANCHOR_END: checked-nat

-- ANCHOR: local-body
elab "#showNatBody" : command => do
  liftTermElabM do
    withLocalDeclD `x (mkConst ``Nat) fun _ => do
      let env ← getEnv
      let stx ←
        match Parser.runParserCategory env `term "x * 2" with
        | .ok stx => pure stx
        | .error err => throwError err
      let e ← Term.elabTerm stx none
      Term.synthesizeSyntheticMVarsNoPostponing
      let e ← instantiateMVars e
      logInfo m!"{repr e}"

#showNatBody
-- ANCHOR_END: local-body

-- ANCHOR: lambda-expression
elab "#showTermExpr " t:term : command => do
  liftTermElabM do
    let e ← Term.elabTerm t none
    Term.synthesizeSyntheticMVarsNoPostponing
    let e ← instantiateMVars e
    logInfo m!"{repr e}"

#showTermExpr fun (x : Nat) => x * 2
-- ANCHOR_END: lambda-expression

end PipelineExamples.TermElaboration
