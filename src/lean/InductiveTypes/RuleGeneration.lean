import Lean.Elab.GuardMsgs

open Lean Elab Command in
elab "#check_command_failure" "in" cmd:command : command => do
  let state ← get
  let messages ← Lean.Elab.Tactic.GuardMsgs.runAndCollectMessages cmd
  set state
  unless messages.hasErrors do
    throwError "unexpected success"
  modify fun state => {
    state with messages := state.messages ++ messages.errorsToInfos
  }

namespace InductiveTypes.RuleGeneration

-- ANCHOR: tree
inductive MyTree (α : Type) : Type where
  | leaf : α → MyTree α
  | branch : MyTree α → MyTree α → MyTree α
-- ANCHOR_END: tree

-- ANCHOR: tree-recursor
#print MyTree.rec
-- ANCHOR_END: tree-recursor

-- ANCHOR: bad
#check_command_failure in
inductive Bad : Prop where
  | wrap : (Bad → False) → Bad
-- ANCHOR_END: bad

-- ANCHOR: loop
namespace HypotheticalBad

axiom Bad : Prop
axiom wrap : (Bad → False) → Bad
axiom badRec {P : Prop} : ((Bad → False) → P) → Bad → P

def unwrap : Bad → (Bad → False) := badRec fun f => f

def loop (x : Bad) : False := unwrap x x

def bad : Bad := wrap loop

#check loop bad

end HypotheticalBad
-- ANCHOR_END: loop

end InductiveTypes.RuleGeneration
