import { LeanBlock } from "../../../components/LeanBlock";

import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "well-founded-recursion",
  sourceModule: "InductiveTypes.WellFoundedRecursion",
  title: "Well-Founded Recursion",
  body: (
    <>
      <section>
        <h2>From structural recursion to strong recursion</h2>
        <p>
          In <dfn>structural recursion</dfn>, we match an inductive value
          against a constructor and make recursive calls on the recursive
          arguments of that constructor. After matching a natural number as{" "}
          <code>n.succ</code>, for example, we may use the result recursively
          computed for <code>n</code>. After matching a list as{" "}
          <code>.cons x xs</code>, we may use the result for <code>xs</code>.
          These are exactly the recursive results supplied by the elimination
          rules for <code>Nat</code> and <code>List</code>.
        </p>
        <p>
          For natural numbers, there is a well-known principle that is more
          flexible. When defining the result at <code>n</code>, we should be
          able to use results already available at every <code>m &lt; n</code>,
          not just at the immediate predecessor. This is the strong recursion
          principle.
        </p>
        <p>
          We obtain its Lean formulation by specializing the general
          well-founded recursion rule to natural numbers and their less-than
          relation.
        </p>
        <LeanBlock
          module="InductiveTypes.WellFoundedRecursion"
          anchor="strong-rec"
        />
        <p>
          To produce a value in <code>C n</code>, <code>step</code> may request
          a value in <code>C m</code> for any <code>m</code>, provided it
          supplies evidence that <code>m &lt; n</code>.
          <code>Nat.lt_wfRel.wf</code> supplies the fact that less-than on
          natural numbers is well-founded. We will explain why the underlying{" "}
          <code>WellFounded.fix</code> construction works after studying
          well-foundedness itself.
        </p>
        <p>
          Many useful definitions need this extra freedom. Here is a small
          example with natural numbers.
          <code>countOnes n</code> counts the number of ones in the binary
          representation of <code>n</code>.
        </p>
        <LeanBlock
          module="InductiveTypes.WellFoundedRecursion"
          anchor="count-ones"
        />
        <p>
          For a nonzero <code>n</code>, the remainder <code>n % 2</code> is its
          final binary digit, while <code>n / 2</code> contains the remaining
          digits. The recursive call must supply a proof that{" "}
          <code>n / 2 &lt; n</code>, which is given by the automation tactic.
        </p>
        <p>
          This example shows what strong recursion allows. To understand why
          descent along a well-founded relation justifies recursion—and to
          extend the idea beyond natural numbers—we now turn to accessibility.
        </p>
      </section>

      <section>
        <h2>Accessibility makes descent inductive</h2>
        <p>
          Let <code>≺</code> be a relation on a type <code>α</code>, intended to
          express a notion of descent: we read <code>y ≺ x</code> as “
          <code>y</code> is smaller than <code>x</code>.” An element{" "}
          <code>x</code> is <dfn>accessible</dfn> when every smaller{" "}
          <code>y ≺ x</code> is itself accessible. This is an inductive
          definition: its single introduction rule asks for accessibility
          evidence for every smaller element. A relation is{" "}
          <dfn>well-founded</dfn> when every element is accessible.
        </p>
        <p>
          Lean represents accessibility and well-foundedness by <code>Acc</code>{" "}
          and <code>WellFounded</code>. It writes the relation as{" "}
          <code>r : α → α → Prop</code>, with <code>r y x</code> corresponding
          to <code>y ≺ x</code>.
        </p>
        <LeanBlock
          module="InductiveTypes.WellFoundedRecursion"
          anchor="accessibility"
        />
        <p>
          The constructor <code>Acc.intro</code> turns an evidence function{" "}
          <code>∀ y, r y x → Acc r y</code> into evidence of{" "}
          <code>Acc r x</code>. The constructor of <code>WellFounded r</code>{" "}
          asks for <code>Acc r x</code> for every <code>x</code>.
        </p>
        <p>
          We can now show that our definition of well-foundedness implies the
          usual mathematical definition that there is no infinite descending
          chain. The following theorem says that no infinite chain can start
          from an accessible element <code>x</code>.
        </p>
        <LeanBlock
          module="InductiveTypes.WellFoundedRecursion"
          anchor="no-infinite-descent"
        />
        <p>
          We induct on <code>hx</code>. After identifying <code>x</code> with{" "}
          <code>f 0</code>, we construct the remaining chain <code>tail</code>{" "}
          from <code>f 1</code> as <code>fun n =&gt; f n.succ</code>. The first
          descent step then enables the induction hypothesis to rule out this{" "}
          <code>tail</code>.
        </p>
      </section>

      <section>
        <h2>Deriving the recursion rule</h2>
        <p>
          Well-founded recursion is just non-dependent structural recursion on{" "}
          <code>Acc r x</code>.
        </p>
        <LeanBlock
          module="InductiveTypes.WellFoundedRecursion"
          anchor="wf-rec"
        />
        <p>
          In the <code>Acc.intro</code> case, <code>Acc.ndrec</code> receives
          both the accessibility evidence for every smaller <code>y</code> and
          the recursively computed results in <code>C y</code>. A well-founded
          recursion step ignores the former and uses the latter to produce a
          result in <code>C x</code>. A proof <code>wf : WellFounded r</code>{" "}
          supplies <code>wf.apply x : Acc r x</code> for every <code>x</code>.
          Applying <code>Acc.ndrec</code> to this evidence gives the desired
          result in <code>C x</code>; <code>WellFounded.fix</code>, used earlier
          to define <code>strongRecOn</code>, packages this construction into
          the usual well-founded recursion rule.
        </p>
      </section>

      <section>
        <h2>Writing well-founded recursion directly</h2>
        <p>
          In ordinary Lean code, we do not need to apply{" "}
          <code>WellFounded.fix</code> explicitly. Lean can often infer the
          termination argument automatically; here we write both clauses
          explicitly to expose it:
        </p>
        <LeanBlock
          module="InductiveTypes.WellFoundedRecursion"
          anchor="termination-by"
        />
        <p>
          <code>termination_by n</code> declares <code>n</code> to be the
          termination measure. Lean uses typeclass inference to find a
          well-founded relation on the type of this measure; for natural
          numbers, the resulting comparison simplifies to <code>&lt;</code>. At
          each recursive call, it evaluates the measure at the new arguments and
          asks us to prove that the result is smaller than the current measure.
          Here the only recursive call produces the goal{" "}
          <code>n / 2 &lt; n</code>.
        </p>
        <p>
          <code>decreasing_by</code> supplies a tactic script for these
          generated goals. The script runs in the local context of each call, so
          in this example it can use the fact that the <code>else</code> branch
          has ruled out <code>n = 0</code>. The <code>omega</code> tactic then
          proves the required inequality. These two clauses guide elaboration
          rather than changing the function&apos;s result; once the decrease is
          established, Lean elaborates the definition using well-founded
          recursion.
        </p>
      </section>
    </>
  ),
};
