namespace InductiveTypes.WellFoundedRecursion

-- ANCHOR: strong-rec
universe u v

def strongRecOn {C : Nat → Sort u}
    (step : (n : Nat) → ((m : Nat) → m < n → C m) → C n)
    (n : Nat) : C n :=
  WellFounded.fix Nat.lt_wfRel.wf step n
-- ANCHOR_END: strong-rec

-- ANCHOR: count-ones
def countOnes : Nat → Nat :=
  strongRecOn fun n countSmaller =>
    if h : n = 0 then
      0
    else
      have smaller : n / 2 < n := by omega
      n % 2 + countSmaller (n / 2)
        smaller

#eval countOnes 13
-- ANCHOR_END: count-ones

-- ANCHOR: accessibility
#print Acc
#print WellFounded
-- ANCHOR_END: accessibility

-- ANCHOR: no-infinite-descent
theorem no_infinite_descent {α : Sort u} {r : α → α → Prop}
    {x : α} (hx : Acc r x) :
    ¬ ∃ f : Nat → α, f 0 = x ∧ ∀ n, r (f n.succ) (f n) := by
  induction hx with
  | intro x _ ih =>
      rintro ⟨f, rfl, descends⟩
      have tail :
          ∃ g : Nat → α, g 0 = f 1 ∧ ∀ n, r (g n.succ) (g n) :=
        ⟨fun n => f n.succ, rfl, fun n => descends n.succ⟩
      exact ih (f 1) (descends 0) tail
-- ANCHOR_END: no-infinite-descent

-- ANCHOR: wf-rec
#check Acc.ndrec
-- ANCHOR_END: wf-rec

-- ANCHOR: termination-by
def countOnesDirect (n : Nat) : Nat :=
  if n = 0 then
    0
  else
    n % 2 + countOnesDirect (n / 2)
termination_by n
decreasing_by omega
-- ANCHOR_END: termination-by

end InductiveTypes.WellFoundedRecursion
