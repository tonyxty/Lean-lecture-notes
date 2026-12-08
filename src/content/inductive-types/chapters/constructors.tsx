import {
  InferenceRule,
  InferenceRules,
} from "../../../components/InferenceRule";
import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "constructors",
  sourceModule: "InductiveTypes.Constructors",
  title: "Defining Data with Constructors",
  quote: "« Ἆρ᾽ οὖν οὐκ οἶσθ᾽ ὅτι παντὸς ἔργου ἀρχὴ μέγιστον; »",
  quoteLanguage: "grc",
  quoteTranslation: "“The beginning is the most important part of any work.”",
  quoteSource: "Plato, Republic",
  body: (
    <>
      <section>
        <h2>Tagged unions</h2>
        <p>
          A tagged union is a simple, non-recursive case of inductive types. It
          encodes data as one of several alternative forms. Each form has a
          name, called its tag, and may carry data of its own. Each form is
          represented in the declaration as a constructor, which determines
          exactly what data a value of that form carries. Two useful
          “degenerate” cases have familiar names: an enumeration has no data
          attached to any of its forms, while a structure has just one form.
        </p>
        <p>
          Suppose a space fleet program logs orders such as “Natural Selection,
          ahead four.” Each order is either an ahead setting, a rotation, a
          firing order, or a stop.
        </p>
        <LeanBlock module="InductiveTypes.Constructors" anchor="commands" />
        <p>
          <code>Weapon</code> is an enumeration: each of its four tags carries
          no additional data.
          <code>DirectionVector</code> is a structure: every vector is built
          with its single <code>.mk</code> constructor, which takes three{" "}
          <code>Float</code> components.
          <code>Command</code> is a tagged union with different payloads:{" "}
          <code>.stop</code> carries none, <code>.ahead</code> carries a{" "}
          <code>Nat</code>, <code>.rotate</code> carries a{" "}
          <code>DirectionVector</code>, and <code>.fire</code> carries a weapon,
          direction vector, and energy level.
        </p>
        <p>
          Each form of <code>Command</code> carries exactly the data it needs,
          and nothing else. In languages without tagged unions, programmers
          often simulate this with a single record containing fields for every
          possible form. That type cannot state which fields are required for a
          particular form, and we have to invent sentinel values or placeholders
          for the fields unused by that form. And there is no guarantee that a
          well-typed value carries all the information its form needs — a firing
          command may reach the firing code with a placeholder direction. Sounds
          dangerous.
        </p>
      </section>

      <section>
        <h2>Inductive types that are actually inductive</h2>
        <p>
          Tagged unions are inductive types in the technical sense. But none of
          their constructors takes a value of the type being defined. In{" "}
          <code>MyNat</code>, <code>.succ</code> does, making the declaration
          recursive.
        </p>
        <LeanBlock module="InductiveTypes.Constructors" anchor="my-nat" />
        <p>
          Rather than list infinitely many numerals, this declaration gives a
          finite recipe for building each one. The introduction rule for{" "}
          <code>zero</code> has no premise. The rule for <code>succ</code> has
          one premise, <code>n : MyNat</code>, and concludes{" "}
          <code>MyNat.succ n : MyNat</code>. The value <code>three</code> is
          formed by applying <code>.succ</code> three times to{" "}
          <code>.zero</code>.
        </p>
        <p>
          Every value built from these constructors has a finite constructor
          tree. This finiteness is what makes recursion possible. The next
          chapter gives the elimination rule that lets us define functions from{" "}
          <code>MyNat</code> by recursion.
        </p>
      </section>

      <section>
        <h2>Reading a declaration as rules</h2>
        <p>
          The declaration for <code>MyNat</code> already determines its
          formation and introduction rules. An inference rule displays its
          premises above a horizontal line and its conclusion below. An empty
          space above the line means no premises are needed.
        </p>
        <div className="box">
          <div className="term">
            <strong>Formation</strong>
            <span>
              <code>MyNat : Type</code>.
            </span>
          </div>
          <div className="term">
            <strong>Introduction</strong>
            <InferenceRules label="Introduction rules for MyNat">
              <InferenceRule
                premises={[]}
                conclusion="Γ ⊢ MyNat.zero : MyNat"
                label="zero-I"
              />
              <InferenceRule
                premises={["Γ ⊢ n : MyNat"]}
                conclusion="Γ ⊢ MyNat.succ n : MyNat"
                label="succ-I"
              />
            </InferenceRules>
          </div>
          <div className="term">
            <strong>Introduction (in Lean)</strong>
            <LeanBlock
              module="InductiveTypes.Constructors"
              anchor="nat-introduction"
            />
          </div>
        </div>
        <p>
          This table is not yet complete. The next chapter adds the elimination
          and computation rules: how to use an inhabitant of <code>MyNat</code>{" "}
          and how those uses reduce on its constructors.
        </p>
      </section>
    </>
  ),
};
