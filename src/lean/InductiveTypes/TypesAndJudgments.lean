namespace InductiveTypes.TypesAndJudgments

-- ANCHOR: checks
#check Nat
#check 4
#check true
#check (fun (n : Nat) => n.succ : Nat → Nat)

variable (n : Nat)

#check n.succ
-- ANCHOR_END: checks

-- ANCHOR: my-bool
inductive MyBool : Type where
  | false : MyBool
  | true : MyBool

def myNot : MyBool → MyBool
  | .false => .true
  | .true => .false

#reduce myNot .true

#reduce myNot .false
-- ANCHOR_END: my-bool

-- ANCHOR: defeq-index
def myBoolType : MyBool → Type
  | .false => Nat
  | .true => Bool

variable (h : myBoolType .true)

#check (h : myBoolType (myNot .false))
-- ANCHOR_END: defeq-index

-- ANCHOR: propeq
theorem myNot_involutive (b : MyBool) : myNot (myNot b) = b := by
  cases b <;> rfl

variable (b : MyBool) (h : myBoolType (myNot (myNot b)))

#check_failure (h : myBoolType b)
-- ANCHOR_END: propeq

end InductiveTypes.TypesAndJudgments
