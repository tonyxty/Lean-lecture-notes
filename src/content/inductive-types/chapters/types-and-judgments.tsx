import { LeanBlock } from "../../../components/LeanBlock";

import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "types-and-judgments",
  sourceModule: "InductiveTypes.TypesAndJudgments",
  title: "Types, Terms, and Judgments",
  quote:
    "“When I make a word do a lot of work like that,” said Humpty Dumpty, “I always pay it extra.”",
  quoteSource: "Lewis Carroll, Through the Looking-Glass",
  body: (
    <>
      <section>
        <h2>Types, terms, and judgments</h2>
        <p>
          Type theory studies terms together with their types. A <dfn>type</dfn>{" "}
          describes which values may occur: <code>Nat</code> describes natural
          numbers, while <code>Bool</code> describes truth values. A{" "}
          <dfn>term</dfn> is a value, program, or proof of a particular type,
          and that type determines where the term may be used and which
          operations make sense. For example, <code>4</code> has type{" "}
          <code>Nat</code>, while <code>true</code> has type <code>Bool</code>.
        </p>
        <p>
          Types are not merely labels attached to terms: being of a particular
          type is part of what it means to be a term. A language implementation,
          however, may infer a term’s type or recover it from context, saving
          the programmer from always needing to write it explicitly.
        </p>
        <p>
          In Lean, the <code>#check</code> command displays these type claims.
        </p>
        <LeanBlock module="InductiveTypes.TypesAndJudgments" anchor="checks" />
        <p>
          Here <code>Nat</code> and <code>Bool</code> are types, while{" "}
          <code>4</code>, <code>true</code>, and the anonymous function are
          terms. The final <code>#check</code> follows{" "}
          <code>variable (n : Nat)</code>, which brings <code>n</code> into
          scope as a natural number; consequently, <code>n.succ</code> has type{" "}
          <code>Nat</code>.
        </p>
        <p>
          Most terms use local variables. The term <code>n.succ</code> can have
          type <code>Nat</code>, but only when <code>n</code> is available as a
          natural number. A <dfn>context</dfn> records the assumptions available
          while considering a term. For example,{" "}
          <code>n : Nat, f : Nat → Bool</code> says that <code>n</code> is a
          natural number and that <code>f</code> maps natural numbers to truth
          values.
        </p>
        <p>
          The Greek letter <code>Γ</code> conventionally stands for an arbitrary
          context. A claim that a term has a type in a context is a{" "}
          <dfn>judgment</dfn>; its rules determine which judgments are
          derivable. In formal notation, <code>Γ ⊢ t : α</code> says that the
          term <code>t</code> has type <code>α</code> under the assumptions in{" "}
          <code>Γ</code>. The turnstile is metanotation, rather than program
          syntax; a type checker determines whether a particular judgment is
          derivable.
        </p>
      </section>

      <section>
        <h2>Formation, introduction, elimination, computation</h2>
        <p>
          Every type construction comes with four families of rules: formation,
          introduction, elimination, and computation. Formation says when an
          expression is a well-formed type; introduction says how to construct
          its values; elimination says how to use a value; and computation says
          how those uses reduce. Begin with a small Boolean type of our own.
        </p>
        <LeanBlock module="InductiveTypes.TypesAndJudgments" anchor="my-bool" />
        <p>
          The declaration gives the type <code>MyBool</code> and its two
          constructors. The pattern match consumes a <code>MyBool</code> value
          by giving one case for each constructor. Its equations hold by
          computation: <code>myNot .true ≡ .false</code> and{" "}
          <code>myNot .false ≡ .true</code>. The two <code>#reduce</code>{" "}
          commands show these reductions directly.
        </p>
        <div className="box">
          <div className="term">
            <strong>Formation</strong>
            <span>
              The declaration tells us that <code>MyBool</code> is a well-formed
              type: <code>MyBool : Type</code>.
            </span>
          </div>
          <div className="term">
            <strong>Introduction</strong>
            <span>
              Its constructors introduce values of that type:{" "}
              <code>.false : MyBool</code> and <code>.true : MyBool</code>.
            </span>
          </div>
          <div className="term">
            <strong>Elimination</strong>
            <span>
              The generated eliminator has one case for each constructor. A
              pattern match on <code>MyBool</code> therefore has a{" "}
              <code>.true</code> case and a <code>.false</code> case.
            </span>
          </div>
          <div className="term">
            <strong>Computation</strong>
            <span>
              Applying the eliminator to a constructor reduces to the matching
              case. Thus <code>myNot .true</code> reduces to <code>.false</code>
              .
            </span>
          </div>
        </div>
        <p>
          As we meet new ways to construct types, these four families of rules
          will give us a way to read and understand them. The next chapter
          writes an inductive declaration directly; later chapters make the
          generated rules precise.
        </p>
      </section>

      <section>
        <h2>Two equalities</h2>
        <p>
          <em>Definitional equality</em>, also called{" "}
          <em>judgemental equality</em> or <em>defeq</em> for short, is built
          into the type theory. It identifies terms by unfolding definitions and
          computing them; it is a relation in the metatheory. We write{" "}
          <code>a ≡ b</code> when <code>a</code> and <code>b</code> are defeq.
          Defeq terms can be used interchangeably. For example,
        </p>
        <LeanBlock
          module="InductiveTypes.TypesAndJudgments"
          anchor="defeq-index"
        />
        <p>
          Here <code>myBoolType</code> matches on a <code>MyBool</code> and
          returns a type: <code>Nat</code> in the <code>.false</code> case and{" "}
          <code>Bool</code> in the <code>.true</code> case. The variable{" "}
          <code>h</code> has type <code>myBoolType .true</code>, but the final{" "}
          <code>#check</code> also accepts it as{" "}
          <code>myBoolType (myNot .false)</code>, because{" "}
          <code>myNot .false</code> is defeq to <code>.true</code>.
        </p>
        <p>
          By contrast, <em>propositional equality</em>, written{" "}
          <code>a = b</code>, is a proposition within the theory.
        </p>
        <LeanBlock module="InductiveTypes.TypesAndJudgments" anchor="propeq" />
        <p>
          The theorem establishes that <code>myNot (myNot b)</code> and{" "}
          <code>b</code> are propositionally equal. This does not make them
          defeq: when <code>b</code> is unknown, <code>myNot (myNot b)</code>{" "}
          does not compute to <code>b</code>. The final{" "}
          <code>#check_failure</code> shows the consequence: a term{" "}
          <code>h</code> of type <code>myBoolType (myNot (myNot b))</code>{" "}
          cannot simply be used as a term of type <code>myBoolType b</code>.
        </p>
      </section>
    </>
  ),
};
