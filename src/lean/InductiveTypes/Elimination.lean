namespace InductiveTypes.Elimination

-- ANCHOR: nat-definition
#print Nat
-- ANCHOR_END: nat-definition

-- ANCHOR: nat-rec
#print Nat.rec
-- ANCHOR_END: nat-rec

-- ANCHOR: squares-below
def squaresBelowByRec : Nat → List Nat :=
  Nat.rec [] fun n previous => n * n :: previous

#eval squaresBelowByRec 5
-- ANCHOR_END: squares-below

-- ANCHOR: squares-below-by-pattern-matching
def squaresBelow : Nat → List Nat
  | 0 => []
  | n + 1 => n * n :: squaresBelow n
-- ANCHOR_END: squares-below-by-pattern-matching

-- ANCHOR: nat-algebra
structure NatAlgebra where
  carrier : Type
  zero : carrier
  succ : carrier → carrier

def natAlgebra : NatAlgebra where
  carrier := Nat
  zero := 0
  succ := Nat.succ

def foldNat (A : NatAlgebra) : Nat → A.carrier
  | 0 => A.zero
  | n + 1 => A.succ (foldNat A n)
-- ANCHOR_END: nat-algebra

-- ANCHOR: nat-algebra-hom
def IsNatAlgebraHom (A B : NatAlgebra) (f : A.carrier → B.carrier) : Prop :=
  f A.zero = B.zero ∧ ∀ n, f (A.succ n) = B.succ (f n)

theorem foldNat_isHom (A : NatAlgebra) : IsNatAlgebraHom natAlgebra A (foldNat A) := by
  constructor
  · rfl
  · intro n
    rfl
-- ANCHOR_END: nat-algebra-hom

-- ANCHOR: nat-algebra-uniqueness
theorem foldNat_unique (A : NatAlgebra) (f : Nat → A.carrier)
    (h : IsNatAlgebraHom natAlgebra A f) (n : Nat) : f n = foldNat A n := by
  induction n with
  | zero => exact h.1
  | succ n ih =>
    calc
      f (Nat.succ n) = A.succ (f n) := by simpa [natAlgebra] using h.2 n
      _ = A.succ (foldNat A n) := congrArg A.succ ih
      _ = foldNat A (Nat.succ n) := by rfl
-- ANCHOR_END: nat-algebra-uniqueness

-- ANCHOR: vec-definition
inductive Vec (α : Type) : Nat → Type where
  | nil : Vec α 0
  | cons {n : Nat} : α → Vec α n → Vec α (Nat.succ n)
-- ANCHOR_END: vec-definition

def Vec.repr {α : Type} [Repr α] {n : Nat} : Vec α n → Nat → Std.Format
  | .nil, _ => ".nil"
  | .cons x xs, prec =>
      Repr.addAppParen (".cons " ++ reprArg x ++ " " ++ Vec.repr xs max_prec) prec

instance {α : Type} {n : Nat} [Repr α] : Repr (Vec α n) where
  reprPrec value prec := Vec.repr value prec

-- ANCHOR: vec-squares
def squaresBelowVecByRec : (n : Nat) → Vec Nat n :=
  Nat.rec .nil fun n previous => .cons (n * n) previous

def squaresBelowVec : (n : Nat) → Vec Nat n
  | 0 => .nil
  | n + 1 => .cons (n * n) (squaresBelowVec n)

#eval squaresBelowVecByRec 4

-- ANCHOR_END: vec-squares

-- ANCHOR: zero-add
theorem zero_add_by_pattern_matching : (n : Nat) → 0 + n = n
  | 0 => rfl
  | n + 1 => congrArg Nat.succ (zero_add_by_pattern_matching n)

example (n : Nat) : 0 + n = n := by
  induction n with
  | zero => rfl
  | succ n ih =>
    change Nat.succ (0 + n) = Nat.succ n
    exact congrArg Nat.succ ih
-- ANCHOR_END: zero-add

end InductiveTypes.Elimination
