import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "tactic",
  sourceModule: "PipelineExamples.Tactic",
  title: "TacticM: proof goals as elaboration state",
  quote:
    "« Diviser chacune des difficultés que j’examinerais, en autant de parcelles qu’il se pourrait. »",
  quoteLanguage: "fr",
  quoteTranslation:
    "“Divide each of the difficulties under examination into as many parts as possible.”",
  quoteSource: "René Descartes, Discourse on the Method",
  body: (
    <>
      <section>
        <h2>From a term to goals</h2>
        <p>
          A <code>by</code> block appears in a term position, but its body is
          parsed as tactic syntax. The surrounding term elaborator knows the
          expected type of the proof. It creates an initial metavariable goal
          whose target is that expected type, then runs tactic elaboration to
          solve the goal.
        </p>
        <LeanBlock module="PipelineExamples.Tactic" anchor="rfl-proof" />
        <p>
          In this example, the initial goal has target <code>1 = 1</code>. The
          tactic <code>rfl</code> closes that goal by assigning the metavariable
          a proof expression.
        </p>
      </section>

      <section>
        <h2>The monad stack</h2>
        <p>
          The extra thing in <code>TacticM</code> is not a new expression
          language. It is a layer of proof-state management above{" "}
          <code>TermElabM</code>. A tactic still has access to term elaboration,
          metavariables, local contexts, messages, and the environment through
          the monads below it.
        </p>
        <LeanBlock
          module="PipelineExamples.Tactic"
          anchor="tactic-elaborator"
        />
        <p>
          The source shape is revealing: a tactic returns <code>Unit</code>. The
          useful result is the updated goal state. If the goal list becomes
          empty, the proof term has been constructed.
        </p>
      </section>

      <section>
        <h2>
          How this fits the route to <code>Expr</code>
        </h2>
        <p>
          Tactics are not a detour away from expressions. They are another way
          to construct them. The input is tactic syntax; the working state is a
          list of metavariable goals; the final product is still a proof
          expression that Lean can check.
        </p>
        <div className="box note">
          <p>
            This is why <code>TacticM</code> sits near <code>TermElabM</code>{" "}
            and <code>MetaM</code> on the monad map: it adds goal-state control
            to the same route toward a checked expression.
          </p>
        </div>
      </section>
    </>
  ),
};
