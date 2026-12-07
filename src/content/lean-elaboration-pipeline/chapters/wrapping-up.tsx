import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "wrapping-up",
  sourceModule: "PipelineExamples.WrappingUp",
  title: "Wrapping up: what lies beyond this path",
  quote:
    "“There are more things in heaven and earth, Horatio, than are dreamt of in your philosophy.”",
  quoteSource: "William Shakespeare, Hamlet, Act 1, Scene 5",
  body: (
    <>
      <section>
        <h2>The path we followed</h2>
        <p>
          We have followed one narrow but important route through Lean. Source
          text is parsed into <code>Syntax</code>. Command elaboration decides
          what kind of top-level action that syntax represents. Term elaboration
          turns term syntax into <code>Expr</code>, using <code>MetaM</code> for
          type inference, metavariables, unification, reduction, and
          local-context reasoning.
          <code>CoreM</code> supplies the shared compiler context underneath
          those operations.
        </p>
        <p>
          The result is not merely a prettier syntax tree. An <code>Expr</code>{" "}
          has resolved constants, inserted implicit arguments, explicit binders,
          universe levels, applications, lambdas, metavariables if any remain,
          and local or bound variable references. This is the object that can be
          checked against Lean&apos;s type theory.
        </p>
      </section>

      <section>
        <h2>What we did not cover</h2>
        <div className="box">
          <div className="term">
            <strong>Kernel checking</strong>
            <span>
              Elaborators build expressions, but the kernel is the trusted
              checker. Start from a completed declaration and ask what still has
              to be verified: the declared type, the value expression, universe
              levels, binder scopes, and definitional equality. Elaboration may
              use search and heuristics, but the kernel receives explicit
              objects that must check. For more context, see the{" "}
              <a href="https://lean-lang.org/doc/reference/latest/Elaboration-and-Compilation/">
                kernel discussion in the Lean manual{" "}
              </a>{" "}
              .
            </span>
          </div>
          <div className="term">
            <strong>Typeclass search</strong>
            <span>
              We treated instance synthesis as a service used during
              elaboration. Its search procedure, priorities, local instances,
              and failure modes deserve their own discussion. Look for the
              instance metavariables created by overloaded numerals, arithmetic
              notation, coercions, and local instances; then ask which parts of
              the expected type, local context, and environment make the
              instance problem solvable. For a focused algorithmic account, read{" "}
              <a href="https://arxiv.org/abs/2001.04301">
                Tabled Typeclass Resolution{" "}
              </a>{" "}
              .
            </span>
          </div>
          <div className="term">
            <strong>Equation compilation</strong>
            <span>
              Pattern matching, recursive definitions, termination checking, and
              generated auxiliary declarations sit beyond the simple{" "}
              <code>x * 2</code> example. Compare a one-line definition with a
              pattern-matching definition, then add recursion; the interesting
              issues are how patterns become case splits, how auxiliary
              declarations are generated, and how Lean justifies termination.
              Jesper Cockx&apos;s thesis{" "}
              <a href="https://jesper.sikanda.be/files/thesis-final-digital.pdf">
                Dependent pattern matching and proof-relevant unification{" "}
              </a>{" "}
              is a good deeper reference.
            </span>
          </div>
          <div className="term">
            <strong>Environment extensions</strong>
            <span>
              Attributes, scoped extensions, persistent environment extensions,
              and imported data explain how Lean remembers more than ordinary
              constants. This is where notation, simplifier rules, scoped data,
              and imported extension state show how one command changes what
              later commands can see without merely adding another declaration.
              The{" "}
              <a href="https://lean-lang.org/doc/reference/latest/Attributes/">
                attributes chapter of the Lean manual{" "}
              </a>{" "}
              is a useful entry point because many extensions are exposed to
              users through attributes.
            </span>
          </div>
          <div className="term">
            <strong>Pretty printing</strong>
            <span>
              Delaboration moves in the reverse direction: from internal{" "}
              <code>Expr</code> toward readable syntax for goals, errors,
              hovers, and generated output. It is not parsing in reverse: Lean
              must choose names, hide implicit arguments, use notation, and
              avoid printing something misleading. The metaprogramming
              book&apos;s{" "}
              <a href="https://leanprover-community.github.io/lean4-metaprogramming-book/extra/03_pretty-printing.html">
                pretty-printing chapter{" "}
              </a>{" "}
              gives a concrete path into delaborators and unexpanders.
            </span>
          </div>
          <div className="term">
            <strong>Editor requests</strong>
            <span>
              Hovers, completions, diagnostics, and goal views use server-side
              request machinery. They reuse elaboration results and stored
              frontend state rather than forming a separate source-to-Expr
              pipeline. A useful exercise is to ask which part of the source has
              already been parsed, elaborated, and recorded when an editor
              feature answers. The{" "}
              <a href="https://lean-lang.org/doc/reference/latest/Elaboration-and-Compilation/">
                info-tree discussion in the Lean manual{" "}
              </a>{" "}
              explains the side data that makes these interactions possible.
            </span>
          </div>
          <div className="term">
            <strong>Simplification</strong>
            <span>
              The simplifier works after expressions exist. It has its own state
              for rewrite rules, caches, congruence reasoning, discharge
              procedures, and tracing. Its input is already an <code>Expr</code>
              ; its work is to transform that expression in a controlled way
              using the rules and procedures available at that point. The{" "}
              <a href="https://lean-lang.org/doc/reference/latest/The-Simplifier/">
                simplifier chapter of the Lean manual{" "}
              </a>{" "}
              is the natural next stop.
            </span>
          </div>
          <div className="term">
            <strong>Code generation</strong>
            <span>
              For executable definitions, there is more work after elaboration:
              compilation to lower-level intermediate forms and eventually
              executable code. That is a different story from producing the
              kernel expression. Compare the kernel expression with executable
              code: the kernel cares about type-theoretic correctness, while the
              compiler later cares about evaluable definitions, erasure of
              proof-irrelevant data, recursion schemes, and lower-level
              representations. For the runtime side of that story, see the{" "}
              <a href="https://lean-lang.org/doc/reference/latest/Run-Time-Code/">
                run-time code chapter of the Lean manual{" "}
              </a>{" "}
              .
            </span>
          </div>
        </div>
      </section>

      <section>
        <h2>How to keep using the monad map</h2>
        <p>
          The map is most useful when read as a capability guide. If a
          computation runs in <code>TermElabM</code>, it can use term
          elaboration state and also call into <code>MetaM</code> and{" "}
          <code>CoreM</code> services. If a dotted arrow appears, look for the
          explicit runner and ask what context or state must be supplied.
        </p>
        <p>
          Avoid reading the map as a timeline.
          <code>MetaM</code> and <code>CoreM</code> are not later compiler
          phases after term elaboration. They are services used while
          elaboration is happening. The better question is: what information is
          available here, what mutable state can change, and what kind of object
          is this computation trying to produce?
        </p>
      </section>

      <section>
        <h2>Good next experiments</h2>
        <ul>
          <li>
            Modify <code>#showExpr</code> so it prints both the inferred type
            and the final instantiated expression.
          </li>
          <li>
            Write a small command elaborator that elaborates two terms and
            compares their types.
          </li>
          <li>
            Write a term elaborator that creates a metavariable explicitly, adds
            constraints, and prints the result before and after{" "}
            <code>instantiateMVars</code>.
          </li>
          <li>
            Inspect a proof written with tactics and compare the goal-state
            steps with the final proof expression.
          </li>
          <li>
            Follow one error message backward: ask which layer had enough
            information to report it, and which object it was inspecting.
          </li>
        </ul>
      </section>
    </>
  ),
};
