import Lean

open Lean Elab Tactic

namespace PipelineExamples.Tactic

-- ANCHOR: rfl-proof
example : 1 = 1 := by
  rfl
-- ANCHOR_END: rfl-proof

-- ANCHOR: tactic-elaborator
#print Lean.Elab.Tactic.Tactic
-- ANCHOR_END: tactic-elaborator

-- ANCHOR: finish-rfl
macro "finish_rfl" : tactic => `(tactic| rfl)

example : 1 = 1 := by
  finish_rfl
-- ANCHOR_END: finish-rfl

-- ANCHOR: count-goals
elab "count_goals" : tactic => do
  let goals ← getGoals
  logInfo m!"goals: {goals.length}"

example : True := by
  count_goals
  trivial
-- ANCHOR_END: count-goals

end PipelineExamples.Tactic
