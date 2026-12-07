import InductiveTypes.EqualityAsInductiveFamily

namespace InductiveTypes.ConstructorDiscriminationAndInjectivity

-- ANCHOR: true-ne-false
def truthProbe : Bool → Prop :=
  Bool.rec False True

example : Bool.true ≠ .false := fun h =>
  (h ▸ True.intro : truthProbe .false)
-- ANCHOR_END: true-ne-false

-- ANCHOR: pred
def pred : Nat → Nat :=
  Nat.rec 0 (fun n _ => n)

example (n : Nat) : pred n.succ = n := rfl
-- ANCHOR_END: pred

-- ANCHOR: succ-injective
example {m n : Nat} (h : m.succ = n.succ) : m = n :=
  congrArg pred h
-- ANCHOR_END: succ-injective

-- ANCHOR: constructor-tactics
example : Bool.true ≠ .false := by
  intro h
  cases h

example {m n : Nat} (h : m.succ = n.succ) : m = n := by
  injection h
-- ANCHOR_END: constructor-tactics

end InductiveTypes.ConstructorDiscriminationAndInjectivity
