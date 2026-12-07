import Lean

open Lean Elab Command Term

namespace PipelineExamples.CommandElaboration

-- ANCHOR: command-elaborator
#print Lean.Elab.Command.CommandElab
-- ANCHOR_END: command-elaborator

-- ANCHOR: assert-type
def double (x : Nat) := x * 2

elab "#assertType " termStx:term " : " typeStx:term : command => do
  liftTermElabM do
    let expected ← Term.elabType typeStx
    let _ ← Term.elabTermEnsuringType termStx expected
    Term.synthesizeSyntheticMVarsNoPostponing
    logInfo "success"

#assertType double 3 : Nat
-- ANCHOR_END: assert-type

end PipelineExamples.CommandElaboration
