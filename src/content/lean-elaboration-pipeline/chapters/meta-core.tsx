import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "meta-core",
  sourceModule: "PipelineExamples.MetaCore",
  title: "MetaM and CoreM: services used by the elaborator",
  quote: "“It is a capital mistake to theorize before one has data.”",
  quoteSource: "Arthur Conan Doyle, A Scandal in Bohemia",
  body: (
    <>
      <section>
        <h2>
          <code>MetaM</code>: answering type-directed questions
        </h2>
        <p>
          <code>MetaM</code> is the part of the route that reasons about
          partially built expressions. It can infer a type, compare two
          expressions, reduce a definition, and record the placeholders that
          still need answers. Term elaboration uses those services while it
          gives meaning to source syntax.
        </p>
      </section>

      <section>
        <h2>Metavariables: typed placeholders</h2>
        <p>
          A metavariable is a typed placeholder inside an expression. Lean can
          leave one temporarily unknown while it collects information from an
          expected type, an argument, or the local context. When enough
          information arrives, it assigns the placeholder an expression.
        </p>
        <div className="box">
          <div className="term">
            <strong>Expected type</strong>
            <span>
              In <code>([] : List Nat)</code>, the annotation tells Lean that
              the missing element type is <code>Nat</code>.
            </span>
          </div>
          <div className="term">
            <strong>Proof goal</strong>
            <span>
              In a <code>by</code> block, the current goal is also a
              metavariable: a placeholder for the proof expression that the
              tactic must build.
            </span>
          </div>
        </div>
        <LeanBlock
          module="PipelineExamples.MetaCore"
          anchor="resolved-list-nil"
        />
        <p>
          The checked expression shows the result after the annotation has
          supplied the missing type.
        </p>
      </section>

      <section>
        <h2>
          <code>CoreM</code>: shared compiler context
        </h2>
        <p>
          <code>CoreM</code> provides the shared background for these
          computations: the environment of declarations, options, messages,
          tracing, and file-level context. It is beneath <code>MetaM</code>, so
          a meta-level operation can both reason about an expression and consult
          the declarations already known to Lean.
        </p>
      </section>

      <section>
        <h2>The service split</h2>
        <div className="two-column">
          <div className="box">
            <h3>
              <code>MetaM</code>
            </h3>
            <p>
              Metavariables, local context, type-directed comparison, and
              expression-level reasoning.
            </p>
          </div>
          <div className="box">
            <h3>
              <code>CoreM</code>
            </h3>
            <p>
              Environment, options, messages, and the shared compiler context.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2>The relationship in one sentence</h2>
        <div className="box note">
          <p>
            <code>TermElabM</code> turns term syntax into an expression;{" "}
            <code>MetaM</code> answers the type-directed questions needed to
            make it valid; <code>CoreM</code> provides the declarations and
            compiler context underneath both.
          </p>
        </div>
      </section>
    </>
  ),
};
