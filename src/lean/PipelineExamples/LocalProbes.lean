import Lean
import PipelineExamples.CommandElaboration
import PipelineExamples.MetaCore

open Lean Elab Command Term Meta Tactic

namespace PipelineExamples.LocalProbes

-- ANCHOR: helper-commands
elab "#parseTerm " s:str : command => do
  let input := s.getString
  let env ← getEnv
  match Parser.runParserCategory env `term input with
  | .ok stx => logInfo m!"term syntax kind: {stx.getKind}"
  | .error err => logError err

elab "#showExpr " t:term : command => do
  liftTermElabM do
    let e ← Term.elabTerm t none
    Term.synthesizeSyntheticMVarsNoPostponing
    let e ← instantiateMVars e
    logInfo m!"{repr e}"
-- ANCHOR_END: helper-commands

-- ANCHOR: probes
#parseTerm "x * 2"

#showExpr fun (x : Nat) => x * 2

#assertType PipelineExamples.CommandElaboration.double 3 : Nat

#defeq (Nat.succ 1) ≟ 2
-- ANCHOR_END: probes

end PipelineExamples.LocalProbes
