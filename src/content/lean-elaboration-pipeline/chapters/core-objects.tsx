import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "core-objects",
  sourceModule: "PipelineExamples.CoreObjects",
  title: "Important objects: Syntax, terms, environments, and Expr",
  quote: "“Words are but the signs of ideas.”",
  quoteSource:
    "Samuel Johnson, Preface to A Dictionary of the English Language",
  body: (
    <>
      <section>
        <h2>A fixed example</h2>
        <p>
          The notes reuse one small declaration. In this chapter, the point is
          only to name its pieces.
        </p>
        <LeanBlock
          module="PipelineExamples.CoreObjects"
          anchor="double-definition"
        />
        <p>
          The whole line is a command. The parameter <code>x : Nat</code> gives
          the body a local variable, and the right-hand side <code>x * 2</code>{" "}
          is the term whose meaning must be found.
        </p>
        <div className="box">
          <div className="term">
            <strong>Command</strong>
            <span>
              <code>def double ...</code> asks Lean to extend the environment
              with a new declaration.
            </span>
          </div>
          <div className="term">
            <strong>Term</strong>
            <span>
              <code>x * 2</code> is the expression-bearing body whose meaning
              must be worked out while <code>x : Nat</code> is in scope.
            </span>
          </div>
          <div className="term">
            <strong>Syntax</strong>
            <span>
              Before elaboration, both command and term are still parsed syntax:
              structured source text with positions and node kinds.
            </span>
          </div>
        </div>
      </section>

      <section>
        <h2>Syntax</h2>
        <p>
          <code>Syntax</code> is parsed source, not elaborated meaning. It keeps
          the shape Lean saw in the file: atoms, identifiers, node kinds, source
          positions, and subtrees. For the running example, the command parser
          sees a definition command, and inside it the term parser sees an infix
          term for <code>x * 2</code>.
        </p>
        <LeanBlock
          module="PipelineExamples.CoreObjects"
          anchor="syntax-definition"
        />
        <p>
          The constructors distinguish tree structure from leaves such as tokens
          and identifiers. The details matter to parser and macro authors; for
          this route, the important fact is that <code>Syntax</code> preserves
          source shape without deciding what that shape means.
        </p>
        <div className="box">
          <div className="term">
            <strong>What Syntax knows</strong>
            <span>
              The text has the grammar shape of a command or term. For{" "}
              <code>x * 2</code>, the parser can report a node kind such as{" "}
              <code>«term_*_»</code>.
            </span>
          </div>
          <div className="term">
            <strong>What Syntax does not know</strong>
            <span>
              It has not resolved <code>*</code>, inferred the type of{" "}
              <code>2</code>, looked up <code>x</code> in the local context, or
              proved that the expression is type-correct.
            </span>
          </div>
        </div>
      </section>

      <section>
        <h2>Environment</h2>
        <p>
          The environment is Lean&apos;s global table of declarations and
          supporting compiler data. It is what lets the name <code>Nat</code>{" "}
          mean the natural-number type rather than just three characters in the
          source file.
        </p>
        <div className="box">
          <div className="term">
            <strong>Before the command</strong>
            <span>
              The environment already contains imported declarations such as{" "}
              <code>Nat</code> and the constants used by its operations.
            </span>
          </div>
          <div className="term">
            <strong>After the command</strong>
            <span>
              The environment also contains <code>double</code>, with a type and
              a value represented internally as <code>Expr</code>.
            </span>
          </div>
        </div>
      </section>

      <section>
        <h2>Terms</h2>
        <p>
          A term is a piece of Lean syntax that is supposed to denote something:
          a value, a type, or a proof. The annotation <code>Nat</code>, the body{" "}
          <code>x * 2</code>, and propositions such as <code>p → p</code> are
          all terms.
        </p>
        <div className="box note">
          <p>
            In these notes, &quot;term&quot; means the source-language phrase
            before it has been converted into Lean&apos;s internal expression
            datatype.
          </p>
        </div>
      </section>

      <section>
        <h2>Expr</h2>
        <p>
          <code>Expr</code> is Lean&apos;s core language after elaboration: a
          typed lambda calculus with constants, applications, lambdas, bound
          variables, universes, and dependent function types. It is not a pretty
          version of the source text. It is the representation Lean can type
          check, reduce, compare, and store.
        </p>
        <p>
          Its structure records resolved constants, binders, applications, and
          literals rather than reproducing the original spelling. The exact
          constructor tree is useful for metaprogramming; here it matters
          because it is the object Lean can check and store.
        </p>
      </section>
    </>
  ),
};
