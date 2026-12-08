import { LeanBlock } from "../../../components/LeanBlock";

import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "constructor-discrimination-and-injectivity",
  sourceModule: "InductiveTypes.ConstructorDiscriminationAndInjectivity",
  title: "Constructor Discrimination and Injectivity",
  quote: "「一よりして万を知る事。」",
  quoteLanguage: "ja",
  quoteTranslation: "“From one thing, know ten thousand things.”",
  quoteSource: "Miyamoto Musashi, The Book of Five Rings",
  body: (
    <>
      <section>
        <h2>Constructor properties are derived from elimination</h2>
        <p>
          Inductive declarations generate constructors and eliminators. Many
          well-known properties about constructors are consequences of those
          eliminators, rather than additional primitive structure. Two
          especially important examples are discrimination and injectivity.
        </p>
        <p>
          A <dfn>discrimination principle</dfn> says that values made by
          different constructors are distinct. For <code>Bool</code>, this gives{" "}
          <code>.true ≠ .false</code>; for natural numbers,{" "}
          <code>0 ≠ n.succ</code>. For lists, it says that <code>.nil</code>{" "}
          cannot equal <code>.cons x xs</code>. An{" "}
          <dfn>injectivity principle</dfn> says that if two values made by the
          same constructor are equal, then their corresponding arguments are
          equal. For natural numbers, this gives{" "}
          <code>m.succ = n.succ → m = n</code>. For lists, an equality{" "}
          <code>.cons x xs = .cons y ys</code> implies both <code>x = y</code>{" "}
          and <code>xs = ys</code>.
        </p>
        <p>
          Both facts can be derived with an interesting trick: defining a{" "}
          <em>probe</em> with the recursor. We choose the probe so that its
          behavior on constructors computes to the information we want, then use
          equality to compare its results.
        </p>
      </section>

      <section>
        <h2>Discrimination by a proposition-valued probe</h2>
        <p>
          To separate <code>.true</code> from <code>.false</code>, define a
          probe that assigns <code>True</code> to the former and{" "}
          <code>False</code> to the latter. This gives a proposition-valued
          family over <code>Bool</code>. An equality <code>.true = .false</code>{" "}
          would then transport evidence of <code>True</code> into evidence of{" "}
          <code>False</code>, leading to a contradiction.
        </p>
        <LeanBlock
          module="InductiveTypes.ConstructorDiscriminationAndInjectivity"
          anchor="true-ne-false"
        />
        <p>
          In the proof, <code>h ▸ ...</code> performs exactly this transport.
          The type annotation presents the result as{" "}
          <code>truthProbe .false</code>, which computes to <code>False</code>.
          We intentionally write down the proof term instead of using tactics to
          ensure that the proof does not implicitly depend on other derived
          facts.
        </p>
      </section>

      <section>
        <h2>Injectivity by an argument-recovering probe</h2>
        <p>
          To recover the argument of a successor, define a predecessor-like
          probe by recursion. Its zero case can be arbitrary, while its
          successor case returns the argument supplied to the constructor.
        </p>
        <LeanBlock
          module="InductiveTypes.ConstructorDiscriminationAndInjectivity"
          anchor="pred"
        />
        <p>
          If <code>m.succ = n.succ</code>, applying this probe to both sides
          gives an equality of their predecessors. The computation rule for{" "}
          <code>pred</code> then reduces that equality to <code>m = n</code>.
        </p>
        <LeanBlock
          module="InductiveTypes.ConstructorDiscriminationAndInjectivity"
          anchor="succ-injective"
        />
      </section>

      <section>
        <h2>Discrimination and injectivity in Lean</h2>
        <p>
          In ordinary Lean proofs, we usually let tactics supply discrimination
          and injectivity facts for us.
        </p>
        <LeanBlock
          module="InductiveTypes.ConstructorDiscriminationAndInjectivity"
          anchor="constructor-tactics"
        />
        <p>
          In the first example, <code>cases h</code> finds no possible case for
          an equality between different constructors. In the second,{" "}
          <code>injection h</code> recovers equality of the arguments to{" "}
          <code>Nat.succ</code>.
        </p>
        <p>
          These tactics use a generated principle called{" "}
          <code>noConfusion</code>, which combines discrimination and
          injectivity. Interested readers can inspect{" "}
          <code>Nat.noConfusionType</code> and <code>Nat.noConfusion</code> and
          work out how the same principle supports both uses.
        </p>
      </section>
    </>
  ),
};
