import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "term-elaboration",
  sourceModule: "PipelineExamples.TermElaboration",
  title: "Term elaboration: Syntax becomes Expr",
  quote: "„Die Bedeutung eines Wortes ist sein Gebrauch in der Sprache.“",
  quoteLanguage: "de",
  quoteTranslation: "“The meaning of a word is its use in the language.”",
  quoteSource: "Ludwig Wittgenstein, Philosophical Investigations, §43",
  body: (
    <>
      <section>
        <h2>The main crossing</h2>
        <p>
          The parser knows that <code>x * 2</code> has infix term syntax.
          <code>TermElabM</code> determines the internal expression that this
          syntax denotes in the current environment and local context. In the
          running declaration, that local context contains <code>x : Nat</code>.
        </p>
      </section>

      <section>
        <h2>The shape of a term elaborator</h2>
        <p>
          A term elaborator consumes syntax from the <code>term</code> category
          and returns an <code>Expr</code>. It also receives an optional
          expected type, because surrounding syntax often tells Lean what kind
          of expression is needed.
        </p>
        <LeanBlock
          module="PipelineExamples.TermElaboration"
          anchor="term-elaborator"
        />
        <p>
          The expected type is why elaboration is not just parsing with more
          names. In <code>def double (x : Nat) := x * 2</code>, the parameter
          type gives the body useful pressure: <code>x</code> is known to be a{" "}
          <code>Nat</code>, so the overloaded multiplication and numeral can be
          resolved in that context.
        </p>
      </section>

      <section>
        <h2>What changes during elaboration</h2>
        <div className="box">
          <div className="term">
            <strong>Input</strong>
            <span>
              Term <code>Syntax</code> for <code>x * 2</code>.
            </span>
          </div>
          <div className="term">
            <strong>Work</strong>
            <span>
              Use the local context and expected type to resolve names and
              notation, fill in what the source leaves implicit, and check that
              the pieces fit together.
            </span>
          </div>
          <div className="term">
            <strong>Output</strong>
            <span>
              An application-shaped <code>Lean.Expr</code> for the body. The
              declaration value wraps that body in a lambda for the parameter{" "}
              <code>x</code>.
            </span>
          </div>
        </div>
      </section>

      <section>
        <h2>Local variables before and after abstraction</h2>
        <p>
          While the body <code>x * 2</code> is being elaborated under a local
          context, the occurrence of <code>x</code> is represented as a free
          variable expression pointing into that local context. When the final
          declaration value is built, the parameter is abstracted into a lambda,
          and occurrences in the lambda body become bound-variable references.
        </p>
      </section>
    </>
  ),
};
