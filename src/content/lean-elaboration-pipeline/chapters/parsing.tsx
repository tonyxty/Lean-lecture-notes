import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "parsing",
  sourceModule: "PipelineExamples.Parsing",
  title: "Parsing: text becomes command Syntax",
  quote: "“Die Grenzen meiner Sprache bedeuten die Grenzen meiner Welt.”",
  quoteLanguage: "de",
  quoteTranslation: "“The limits of my language mean the limits of my world.”",
  quoteSource: "Ludwig Wittgenstein, Tractatus Logico-Philosophicus, 5.6",
  body: (
    <>
      <section>
        <h2>Command-sized parsing</h2>
        <p>
          Lean does not first parse a whole file into one giant term. It reads
          command-sized pieces. For the running declaration, the outer parser
          recognizes a <code>def</code> command, the declaration name, the
          parameter list, and a right-hand-side term subtree.
        </p>
      </section>

      <section>
        <h2>Parser categories</h2>
        <p>
          Lean parses different phrases with different grammars. A command is
          parsed in the <code>command</code> category, an expression-sized
          phrase is parsed in the <code>term</code> category, and tactic scripts
          are parsed in the <code>tactic</code> category. The local helper{" "}
          <code>#parseTerm</code> deliberately asks only the term parser to
          parse its string.
        </p>
      </section>

      <section>
        <h2>What the syntax tree keeps</h2>
        <div className="box">
          <div className="term">
            <strong>Shape</strong>
            <span>
              The tree records that the file contains a declaration command, and
              that the body contains an infix term.
            </span>
          </div>
          <div className="term">
            <strong>Positions</strong>
            <span>
              Syntax retains enough source-position information for later error
              messages and editor feedback.
            </span>
          </div>
          <div className="term">
            <strong>Node kinds</strong>
            <span>
              The parser assigns names to syntactic forms, such as the term node
              kind for multiplication syntax.
            </span>
          </div>
        </div>
      </section>

      <section>
        <h2>Notations</h2>
        <p>
          Lean&apos;s parser is extensible. Earlier commands may add parser
          rules, and notations are one of the common ways those rules enter the
          surface language. A notation lets users write a familiar form such as{" "}
          <code>x * 2</code> while the parser records an infix syntax node with
          precedence and associativity.
        </p>
        <LeanBlock module="PipelineExamples.Parsing" anchor="custom-notation" />
        <p>
          The notation adds a term parser rule, so the parser can give the same
          characters different tree shapes depending on grouping.
        </p>
        <div className="box note">
          <p>
            At this point, <code>*</code> is still syntax. Parsing can say that
            the term has multiplication shape; it cannot yet decide whether the
            multiplication is for natural numbers, integers, matrices, or some
            overloaded operation supplied by a typeclass.
          </p>
        </div>
      </section>

      <section>
        <h2>A term parser probe</h2>
        <p>
          The local helper from the previous chapter lets us inspect one term
          subtree directly:
        </p>
        <LeanBlock module="PipelineExamples.Parsing" anchor="term-parser" />
      </section>

      <section>
        <h2>Macros rewrite Syntax</h2>
        <p>
          A macro is another way Lean keeps surface language separate from
          internal expressions: it rewrites parsed <code>Syntax</code> into
          other <code>Syntax</code>. Its shape is conceptually{" "}
          <code>Syntax -&gt; Syntax</code>, not <code>Syntax -&gt; Expr</code>.
        </p>
        <LeanBlock module="PipelineExamples.Parsing" anchor="twice-macro" />
        <p>
          The <code>syntax</code> command makes <code>twice 3</code> acceptable
          as a term. The macro rule then expands that term to <code>3 + 3</code>
          . Only after this syntax-level expansion does term elaboration try to
          produce an <code>Expr</code>.
        </p>
      </section>

      <section>
        <h2>What parsing leaves alone</h2>
        <p>
          The parser has recognized the grammar of <code>x * 2</code>, but it
          has not decided which multiplication operation is meant, what type the
          numeral should have, or which local variable the printed name{" "}
          <code>x</code> refers to. Those questions belong to elaboration.
        </p>
      </section>
    </>
  ),
};
