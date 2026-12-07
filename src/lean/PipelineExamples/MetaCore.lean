import Lean

open Lean Elab Command Term Meta

namespace PipelineExamples.MetaCore

elab "#showResolvedExpr " t:term : command => do
  liftTermElabM do
    let e ← Term.elabTerm t none
    Term.synthesizeSyntheticMVarsNoPostponing
    let e ← instantiateMVars e
    logInfo m!"{repr e}"

-- ANCHOR: resolved-list-nil
#showResolvedExpr ([] : List Nat)
-- ANCHOR_END: resolved-list-nil

-- ANCHOR: meta-context
#print Lean.Meta.State
#print Lean.Meta.Context
#check Lean.Meta.MetaM
-- ANCHOR_END: meta-context

-- ANCHOR: core-context
#print Lean.Core.State
#print Lean.Core.Context
#check Lean.Core.CoreM
-- ANCHOR_END: core-context

-- ANCHOR: definitional-equality
elab "#defeq " lhs:term " ≟ " rhs:term : command => do
  liftTermElabM do
    let lhsExpr ← Term.elabTerm lhs none
    let lhsType ← Meta.inferType lhsExpr
    let rhsExpr ← Term.elabTermEnsuringType rhs lhsType
    Term.synthesizeSyntheticMVarsNoPostponing
    if ← Meta.isDefEq lhsExpr rhsExpr then
      logInfo "defeq"
    else
      logInfo "not defeq"

#defeq (Nat.succ 1) ≟ 2

#defeq (1 : Nat) ≟ 2
-- ANCHOR_END: definitional-equality

end PipelineExamples.MetaCore
