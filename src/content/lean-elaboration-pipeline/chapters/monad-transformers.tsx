import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "monad-transformers",
  sourceModule: "PipelineExamples.MonadTransformers",
  title: "Monad transformers: extending a computation",
  quote:
    "“The Analytical Engine has no pretensions whatever to originate anything.”",
  quoteSource: "Ada Lovelace, Notes on the Analytical Engine",
  body: (
    <>
      <section>
        <h2>A transformer adds a capability</h2>
        <p>
          A compiler step rarely needs only one capability. It may need to
          consult an environment, record messages, create fresh names, stop
          early, or update local state. A monad transformer starts with a
          computation context <code>m</code> and defines a new one that keeps{" "}
          <code>m</code>&apos;s behavior while adding a particular kind of
          control or state.
        </p>
      </section>

      <section>
        <h2>
          <code>OptionT</code>: a computation in <code>m</code> that can fail
        </h2>
        <p>
          <code>OptionT m α</code> is a computation in <code>m</code> that can
          fail. Its representation is <code>m (Option α)</code>: it performs the
          same kind of work as an <code>m</code>-computation, then either
          produces a value of type <code>α</code> or reports failure with{" "}
          <code>none</code>.
        </p>
        <p>
          The implementation is short because the representation already
          contains both ideas. It gives the transformed computation monadic
          operations and separate operations for crossing the{" "}
          <code>OptionT</code> boundary in either direction.
        </p>
        <p>
          The checked code reconstructs Lean&apos;s library shape in a separate
          teaching namespace, so we can inspect the implementation without
          redefining the library&apos;s <code>OptionT</code>.
        </p>
        <LeanBlock
          module="PipelineExamples.MonadTransformers"
          anchor="optiont-implementation"
        />
        <p>
          <code>pure</code> and <code>bind</code> are the operations that make{" "}
          <code>OptionT m</code> into a monad.
          <code>pure</code> produces a successful computation, while{" "}
          <code>bind</code> sequences computations and passes a value onward
          only after success. The reader can check that they satisfy the monad
          law provided that <code>m</code> does.
        </p>
        <p>
          <code>mk</code> and <code>run</code> are wrapping and unwrapping
          operations: <code>mk</code> wraps an action of type{" "}
          <code>m (Option α)</code> as an <code>OptionT m α</code>, while{" "}
          <code>run</code> unwraps it. In this implementation, both are identity
          functions, but their type signatures mark the boundary of the{" "}
          <code>OptionT</code> layer. Neither sequences the transformed
          computation or executes <code>m</code>, leaving a surrounding runner
          to provide whatever <code>m</code> needs to produce a final result.
        </p>
      </section>

      <section>
        <h2>One computation with state and early failure</h2>
        <p>
          The example below reads an environment represented by a list, parses
          two entries as natural numbers, and accepts the range only when its
          lower bound does not exceed its upper bound. The base{" "}
          <code>StateM Env</code> action reads the environment;{" "}
          <code>OptionT</code> makes that computation fail when a key is absent,
          a value is not a natural number, or the bounds are reversed.
        </p>
        <LeanBlock
          module="PipelineExamples.MonadTransformers"
          anchor="optiont-example"
        />
        <p>
          Each result pairs the unchanged environment with either a range or the
          failure value <code>none</code>. The three runs show success, a
          missing entry, and a rejected range without giving up access to the
          base state.
        </p>
      </section>

      <section>
        <h2>
          <code>StateT</code>: make state an input and an output
        </h2>
        <p>
          <code>StateT σ m α</code> receives a state of type <code>σ</code> and
          produces an <code>m</code>-computation that returns both a value and
          the next state. Its representation is therefore{" "}
          <code>σ → m (α × σ)</code>.
        </p>
        <p>
          Its <code>bind</code> explains state threading directly: run the first
          action with the current state, then run the next action with the state
          it returned. The underlying <code>m</code> remains around the pair, so
          state can be added to an <code>IO</code> action, a failure-aware
          action, or another useful context.
        </p>
        <p>
          <code>StateT.run</code> is also an unwrapping operation, not a monad
          operation. It supplies an initial state and exposes an action of type{" "}
          <code>m (α × σ)</code>; it still does not execute the remaining{" "}
          <code>m</code> layer.
        </p>
        <LeanBlock
          module="PipelineExamples.MonadTransformers"
          anchor="statet-implementation"
        />
      </section>

      <section>
        <h2>Follow the state through two actions</h2>
        <p>
          Here <code>next</code> returns the present natural number and
          increments it. The <code>do</code> block in <code>takeTwo</code> uses
          the <code>StateT</code> implementation above, so the second call
          receives the state produced by the first.
        </p>
        <LeanBlock
          module="PipelineExamples.MonadTransformers"
          anchor="statet-example"
        />
      </section>

      <section>
        <h2>Reading Lean&apos;s computation contexts</h2>
        <p>
          These definitions give a concrete reading rule for the monad map: a
          computation&apos;s monad records the context, state, and control it
          can use while doing its job. The map is not a recipe for expanding
          Lean&apos;s actual implementation into transformers, and it is not a
          timeline of elaboration.
        </p>
        <p>
          When we meet <code>CoreM</code>, <code>MetaM</code>,{" "}
          <code>TermElabM</code>, and <code>CommandElabM</code>, we will ask
          what each one makes available to a computation and how Lean crosses
          their boundaries. We will use the implementations above to explain
          those questions when they arise, rather than reconstructing every
          layer at once.
        </p>
      </section>
    </>
  ),
};
