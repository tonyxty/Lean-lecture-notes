import InductiveTypes.Elimination

namespace InductiveTypes.IndexedInductiveFamilies

open InductiveTypes.Elimination

-- ANCHOR: head-tail
def head {α : Type} {n : Nat} : Vec α n.succ → α
  | .cons x _ => x

def tail {α : Type} {n : Nat} : Vec α n.succ → Vec α n
  | .cons _ xs => xs

def fourPrimes : Vec Nat 4 :=
  .cons 2 (.cons 3 (.cons 5 (.cons 7 .nil)))

#eval head fourPrimes

#eval tail fourPrimes
-- ANCHOR_END: head-tail

-- ANCHOR: basic-operations
def Vec.map {α β : Type} {n : Nat} (f : α → β) : Vec α n → Vec β n
  | .nil => .nil
  | .cons x xs => .cons (f x) (Vec.map f xs)

def Vec.zipWith {α β γ : Type} {n : Nat} (f : α → β → γ) :
    Vec α n → Vec β n → Vec γ n
  | .nil, .nil => .nil
  | .cons x xs, .cons y ys => .cons (f x y) (Vec.zipWith f xs ys)

def Vec.append {α : Type} {l m : Nat}
    (xs : Vec α l) (ys : Vec α m) : Vec α (m + l) :=
  match xs with
  | .nil => ys
  | .cons x xs => .cons x (Vec.append xs ys)

#eval Vec.map Nat.succ fourPrimes
#eval Vec.zipWith (· * ·) fourPrimes (Vec.map Nat.succ fourPrimes)
#eval Vec.append fourPrimes fourPrimes
-- ANCHOR_END: basic-operations

-- ANCHOR: sigma-types
#print Sigma

def SomeVec (α : Type) : Type :=
  Σ n : Nat, Vec α n

def somePrimes : SomeVec Nat :=
  ⟨4, fourPrimes⟩

#check somePrimes.fst
#check somePrimes.snd
-- ANCHOR_END: sigma-types

-- ANCHOR: append-associativity
variable {α : Type} {l m n : Nat}
variable (xs : Vec α l) (ys : Vec α m) (zs : Vec α n)

#check Vec.append (Vec.append xs ys) zs
#check Vec.append xs (Vec.append ys zs)

#check Nat.add_assoc

#check_failure
  Vec.append (Vec.append xs ys) zs = Vec.append xs (Vec.append ys zs)
-- ANCHOR_END: append-associativity

end InductiveTypes.IndexedInductiveFamilies
