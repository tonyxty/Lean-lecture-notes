import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "local-probes",
  sourceModule: "PipelineExamples.LocalProbes",
  title: "Local probes: parsing and expressions",
  quote: "“Das Schönste, was wir erleben können, ist das Geheimnisvolle.”",
  quoteLanguage: "de",
  quoteTranslation:
    "“The most beautiful thing we can experience is the mysterious.”",
  quoteSource: "Albert Einstein, The World as I See It",
  body: (
    <>
      <section>
        <h2>Two observations</h2>
        <p>
          <code>#parseTerm</code> asks Lean to parse a string as a term.
          <code>#showExpr</code> elaborates a term and prints the resulting
          expression. They are observation tools: use the output to see the
          boundary between syntax and meaning, not as an API to reimplement.
        </p>
      </section>

      <section>
        <h2>Example probes</h2>
        <LeanBlock module="PipelineExamples.LocalProbes" anchor="probes" />
        <div className="box note">
          <p>
            The expression output is evidence that elaboration made decisions
            about names and notation. You do not need to read every constructor
            now.
          </p>
        </div>
      </section>

      <section>
        <h2>Run it</h2>
        <div className="box checkpoint">
          <p>
            The browser page does not evaluate Lean. Run{" "}
            <code>lake env lean PipelineExamples/LocalProbes.lean</code> from
            the <code>lean</code> directory to reproduce the checked Syntax and
            Expr output locally.
          </p>
        </div>
      </section>
    </>
  ),
};
