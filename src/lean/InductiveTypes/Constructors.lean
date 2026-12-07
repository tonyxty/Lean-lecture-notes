namespace InductiveTypes.Constructors

-- ANCHOR: commands
inductive Weapon : Type where
  | laser : Weapon
  | kinetic : Weapon
  | particleBeam : Weapon
  | torpedo : Weapon

inductive DirectionVector : Type where
  | mk (x y z : Float) : DirectionVector

inductive Command : Type where
  | stop : Command
  | ahead : Nat → Command
  | rotate : DirectionVector → Command
  | fire (weapon : Weapon) (direction : DirectionVector) (energyLevel : Nat) : Command

def stopped : Command := .stop

def courseForCygnus : Command := .rotate (.mk 0.455649 (-0.536182) 0.710558)

def naturalSelectionOrder : Command := .ahead 4

def defenseOrder : Command := .fire .laser (.mk 0.588348 (-0.196116) 0.784465) 30
-- ANCHOR_END: commands

-- ANCHOR: my-nat
inductive MyNat : Type where
  | zero : MyNat
  | succ : MyNat → MyNat

def three : MyNat := .succ (.succ (.succ .zero))

-- ANCHOR_END: my-nat

-- ANCHOR: nat-introduction
#check MyNat.zero
#check MyNat.succ
-- ANCHOR_END: nat-introduction

end InductiveTypes.Constructors
