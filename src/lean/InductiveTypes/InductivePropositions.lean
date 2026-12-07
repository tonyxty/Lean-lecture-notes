namespace InductiveTypes.InductivePropositions

-- ANCHOR: le-def
#print Nat.le
-- ANCHOR_END: le-def

-- ANCHOR: evidence
def twoLeFive : 2 ≤ 5 :=
  .step (.step (.step .refl))

theorem le_add_right (n k : Nat) : n ≤ n + k := by
  induction k with
  | zero => exact .refl
  | succ k ih => exact .step ih
-- ANCHOR_END: evidence

-- ANCHOR: le-elimination
theorem exists_add_of_le {n m : Nat} (h : n ≤ m) : ∃ k, m = n + k := by
  induction h with
  | refl => exact ⟨0, rfl⟩
  | step h ih =>
      obtain ⟨k, rfl⟩ := ih
      exact ⟨k.succ, rfl⟩
-- ANCHOR_END: le-elimination

-- ANCHOR: decidable
#print Decidable
-- ANCHOR_END: decidable

-- ANCHOR: decide-le
#check Nat.zero_le
#check Nat.succ_le_succ
#check Nat.le_of_succ_le_succ

def decideLE : (n m : Nat) → Decidable (n ≤ m)
  | 0, m => .isTrue (Nat.zero_le m)
  | _ + 1, 0 => .isFalse (by
      intro h
      cases h)
  | n + 1, m + 1 =>
      match decideLE n m with
      | .isTrue h =>
          .isTrue (Nat.succ_le_succ h)
      | .isFalse h =>
          .isFalse (by
            intro h'
            exact h (Nat.le_of_succ_le_succ h'))

#eval decideLE 2 5

#eval decideLE 5 2
-- ANCHOR_END: decide-le

end InductiveTypes.InductivePropositions
