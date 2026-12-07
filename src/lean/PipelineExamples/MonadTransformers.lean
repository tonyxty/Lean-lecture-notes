import Lean

namespace PipelineExamples.MonadTransformers

namespace FromScratch

universe u v

-- ANCHOR: optiont-implementation
abbrev OptionT (m : Type u → Type v) (α : Type u) : Type v :=
  m (Option α)

namespace OptionT

def mk {m : Type u → Type v} {α : Type u} (x : m (Option α)) :
    OptionT m α :=
  x

def run {m : Type u → Type v} {α : Type u} (x : OptionT m α) :
    m (Option α) :=
  x

def pure {m : Type u → Type v} [Pure m] {α : Type u} (a : α) :
    OptionT m α :=
  OptionT.mk (Pure.pure (some a))

def bind {m : Type u → Type v} [Monad m] {α β : Type u}
    (x : OptionT m α) (k : α → OptionT m β) : OptionT m β :=
  OptionT.mk do
    match ← x with
    | none => Pure.pure none
    | some a => k a

def fail {m : Type u → Type v} [Pure m] {α : Type u} : OptionT m α :=
  OptionT.mk (Pure.pure none)

instance instMonad {m : Type u → Type v} [Monad m] : Monad (OptionT m) where
  pure := OptionT.pure
  bind := OptionT.bind

end OptionT
-- ANCHOR_END: optiont-implementation

-- ANCHOR: optiont-example
abbrev Env := List (String × String)
abbrev EnvM (α : Type) : Type := StateM Env α

def lookupNat (key : String) : OptionT EnvM Nat :=
  OptionT.mk do
    let env ← get
    Pure.pure do
      let value ← env.lookup key
      String.toNat? value

def loadRange : OptionT EnvM (Nat × Nat) := do
  let lo ← lookupNat "lower"
  let hi ← lookupNat "upper"
  if lo ≤ hi then
    pure (lo, hi)
  else
    OptionT.fail

#eval OptionT.run loadRange [("lower", "8000"), ("upper", "8080")]
#eval OptionT.run loadRange [("lower", "8000")]
#eval OptionT.run loadRange [("lower", "9000"), ("upper", "8000")]
-- ANCHOR_END: optiont-example

universe u' v'

-- ANCHOR: statet-implementation
abbrev StateT (σ : Type u') (m : Type u' → Type v') (α : Type u') :
    Type (max u' v') :=
  σ → m (α × σ)

namespace StateT

def run {σ : Type u'} {m : Type u' → Type v'} {α : Type u'}
    (x : StateT σ m α) (s : σ) : m (α × σ) :=
  x s

def pure {σ : Type u'} {m : Type u' → Type v'} [Pure m] {α : Type u'}
    (a : α) : StateT σ m α :=
  fun s => Pure.pure (a, s)

def bind {σ : Type u'} {m : Type u' → Type v'} [Monad m] {α β : Type u'}
    (x : StateT σ m α) (k : α → StateT σ m β) : StateT σ m β :=
  fun s => do
    let (a, sNext) ← x s
    k a sNext

instance instMonad {σ : Type u'} {m : Type u' → Type v'} [Monad m] :
    Monad (StateT σ m) where
  pure := StateT.pure
  bind := StateT.bind

end StateT
-- ANCHOR_END: statet-implementation

-- ANCHOR: statet-example
def next : StateT Nat Id Nat :=
  fun n => Pure.pure (n, n + 1)

def takeTwo : StateT Nat Id (Nat × Nat) := do
  let first ← next
  let second ← next
  pure (first, second)

#eval StateT.run takeTwo 10
-- ANCHOR_END: statet-example

end FromScratch

end PipelineExamples.MonadTransformers
