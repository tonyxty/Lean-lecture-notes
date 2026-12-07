import InductiveTypes.IndexedInductiveFamilies

namespace InductiveTypes.EqualityAsInductiveFamily

open InductiveTypes.Elimination

-- ANCHOR: my-eq
universe u

inductive MyEq {α : Sort u} (a : α) : α → Prop where
  | refl : MyEq a a
-- ANCHOR_END: my-eq

-- ANCHOR: eq
#print Eq
#check Eq.refl
#check rfl
-- ANCHOR_END: eq

-- ANCHOR: transport
#check Eq.ndrec

example {α : Type} {a b : α} (P : α → Type)
    (h : a = b) (pa : P a) : P b :=
  h ▸ pa
-- ANCHOR_END: transport

-- ANCHOR: reassociate-length
def reassociateLength {α : Type} {l m n : Nat}
    (v : Vec α ((n + m) + l)) : Vec α (n + (m + l)) :=
  (Nat.add_assoc n m l) ▸ v
-- ANCHOR_END: reassociate-length

-- ANCHOR: equality-elimination
#check Eq.rec
-- ANCHOR_END: equality-elimination

-- ANCHOR: rewrite
example {α : Type} {a b : α}
    (h : a = b) (P : α → Prop) (pa : P a) : P b := by
  rw [← h]
  exact pa
-- ANCHOR_END: rewrite

-- ANCHOR: symmetry
example {α : Type} {a b : α} (h : a = b) : b = a := by
  cases h
  rfl
-- ANCHOR_END: symmetry

end InductiveTypes.EqualityAsInductiveFamily
