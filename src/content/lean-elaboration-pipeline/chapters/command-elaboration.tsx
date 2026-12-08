import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "command-elaboration",
  sourceModule: "PipelineExamples.CommandElaboration",
  title: "Command elaboration: declarations change the environment",
  quote: "« Ἆρ᾽ οὖν οὐκ οἶσθ᾽ ὅτι παντὸς ἔργου ἀρχὴ μέγιστον; »",
  quoteLanguage: "grc",
  quoteTranslation: "“The beginning in every task is the chief thing.”",
  quoteSource: "Plato, Republic, 377a",
  body: (
    <>
      <section>
        <h2>Commands are top-level actions</h2>
        <p>
          A Lean file is processed as a sequence of commands. Some commands
          declare new constants, such as <code>def</code>, <code>theorem</code>,
          and <code>inductive</code>. Other commands inspect the current state,
          such as <code>#check</code> and <code>#eval</code>. In both cases the
          parser has only produced command <code>Syntax</code>; command
          elaboration gives that syntax an effect.
        </p>
        <div className="box">
          <div className="term">
            <strong>Input</strong>
            <span>A command syntax node, such as a parsed declaration.</span>
          </div>
          <div className="term">
            <strong>Computation</strong>
            <span>
              A <code>CommandElabM</code> action that can log messages, read or
              update the environment, inspect options, throw errors, and call
              term elaboration when the command contains terms.
            </span>
          </div>
          <div className="term">
            <strong>Result</strong>
            <span>
              The direct return type is <code>Unit</code>. The useful result is
              the effect: a new declaration, a message, or a failure.
            </span>
          </div>
        </div>
      </section>

      <section>
        <h2>Command elaborators are effectful handlers</h2>
        <p>
          A command elaborator is morally a function from command syntax to an
          effectful action:
        </p>
        <LeanBlock
          module="PipelineExamples.CommandElaboration"
          anchor="command-elaborator"
        />
        <p>
          The return type is <code>Unit</code> because the result of a command
          is its effect on the surrounding compiler state. A declaration command
          may add <code>double</code> to the environment. An inspection command
          such as <code>#check double</code> may leave the environment unchanged
          and add an informational message instead.
        </p>
      </section>

      <section>
        <h2>The declaration handoff</h2>
        <p>
          In <code>def double (x : Nat) := x * 2</code>,{" "}
          <code>CommandElabM</code> owns the declaration and the final
          environment update. It asks <code>TermElabM</code> to elaborate the
          parameter type <code>Nat</code> and the body <code>x * 2</code>.
          During that body elaboration, the local context contains{" "}
          <code>x : Nat</code>. When the work succeeds, the declaration value is
          stored in the environment as an <code>Expr</code>.
        </p>
      </section>
    </>
  ),
};
