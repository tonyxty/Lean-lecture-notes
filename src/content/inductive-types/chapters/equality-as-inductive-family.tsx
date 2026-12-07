import Link from "next/link";
import { LeanBlock } from "../../../components/LeanBlock";

import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "equality-as-inductive-family",
  sourceModule: "InductiveTypes.EqualityAsInductiveFamily",
  title: "Equality as an Inductive Family",
  quote: "“It’s a poor sort of memory that only works backwards.”",
  quoteSource: "Lewis Carroll, Through the Looking-Glass",
  body: (
    <>
      <section>
        <h2>Equality is freely generated from reflexivity</h2>
        <p>
          Equality is an inductive family. For a fixed term <code>a : α</code>,
          the family <code>Eq a : α → Prop</code> varies over a second term. Its
          constructor is reflexivity, which gives evidence at the reflexive
          index <code>a</code>.
        </p>
        <LeanBlock
          module="InductiveTypes.EqualityAsInductiveFamily"
          anchor="my-eq"
        />
        <p>
          The reflexive constructor is the only way to construct evidence of{" "}
          <code>MyEq a b</code>, and it does so only when <code>b</code> is{" "}
          <code>a</code>. As discussed in{" "}
          <Link href="/inductive-types/types-and-judgments">
            Types, Terms, and Judgments
          </Link>
          , it applies whenever the two endpoints are definitionally equal, even
          if they are not written identically.
        </p>
        <p>
          Lean&apos;s built-in equality has this same generated shape. The term{" "}
          <code>rfl</code> is the common notation for the reflexive constructor
          in Lean.
        </p>
        <LeanBlock
          module="InductiveTypes.EqualityAsInductiveFamily"
          anchor="eq"
        />
      </section>

      <section>
        <h2>Elimination transports along a family</h2>
        <p>
          In{" "}
          <Link href="/inductive-types/indexed-inductive-families">
            Indexed Inductive Families
          </Link>
          , we found that associativity of <code>Vec.append</code> could not be
          stated directly because the two sides had length indices that differed
          by associativity of addition.
          <code>Nat.add_assoc n m l</code> gives equality evidence between those
          indices, and we will see how to use it to "convert" between the types.
        </p>
        <p>
          Non-dependent equality elimination is equivalent to an operation
          called <dfn>transport</dfn>. As in{" "}
          <Link href="/inductive-types/elimination">
            Consuming Data with Eliminators
          </Link>
          , non-dependent means that the result type does not depend on the
          value being eliminated; since equality is indexed, it may still depend
          on the index. Given evidence <code>h : a = b</code> and a family{" "}
          <code>P : α → Type</code>, a value of <code>P a</code> can be
          transported to a value of <code>P b</code>. Lean provides this
          operation as <code>Eq.ndrec</code> and also offers the compact
          notation <code>h ▸ pa</code>.
        </p>
        <LeanBlock
          module="InductiveTypes.EqualityAsInductiveFamily"
          anchor="transport"
        />
        <p>
          Read <code>h ▸ pa</code> as transporting <code>pa</code> along{" "}
          <code>h</code>: the equality goes from <code>a</code> to{" "}
          <code>b</code>, and the transported value goes from the fiber{" "}
          <code>P a</code> to the fiber <code>P b</code>. Lean infers the family{" "}
          <code>P</code> from the surrounding types.
        </p>
        <p>
          Transporting along reflexivity does nothing:{" "}
          <code>transport P rfl pa ≡ pa</code>. This is the computation rule for
          transport.
        </p>
        <p>
          For the vectors above, take <code>P k</code> to be{" "}
          <code>Vec α k</code> and transport along{" "}
          <code>Nat.add_assoc n m l</code>. This converts a vector of length{" "}
          <code>(n + m) + l</code> into one of length <code>n + (m + l)</code>.
        </p>
        <LeanBlock
          module="InductiveTypes.EqualityAsInductiveFamily"
          anchor="reassociate-length"
        />
        <p>
          Now <code>reassociateLength (Vec.append xs (Vec.append ys zs))</code>{" "}
          has the same type as <code>Vec.append (Vec.append xs ys) zs</code>, so
          an equality between them is well-formed. Proving that equality is a
          separate task.
        </p>
        <p>
          The full elimination rule uses a motive{" "}
          <code>C : (b : α) → a = b → Type</code>, so what we construct may
          depend on both <code>b</code> and the evidence <code>h : a = b</code>.
          To construct <code>C b h</code> for arbitrary <code>b</code> and{" "}
          <code>h</code>, it is enough to construct the reflexive case{" "}
          <code>C a rfl</code>. This rule is often called <code>J</code>, and
          Lean provides it as <code>Eq.rec</code>.
        </p>
        <LeanBlock
          module="InductiveTypes.EqualityAsInductiveFamily"
          anchor="equality-elimination"
        />
        <p>
          For readers interested in homotopy theory, this has a topological
          interpretation. If we view a type <code>A</code> as a space, and{" "}
          <code>a = b</code> as the type of paths between the points{" "}
          <code>a</code> and <code>b</code>, then the path family{" "}
          <code>fun b : A =&gt; a = b</code> has total space{" "}
          <code>Σ b : A, a = b</code>. Its points are pairs <code>⟨b, p⟩</code>{" "}
          with <code>p : a = b</code>, and the rule above says that this type is
          contractible, with center <code>⟨a, rfl⟩</code>. This can be
          considered the starting point of <em>homotopy type theory</em>, where
          this connection is systematically developed.
        </p>
      </section>

      <section>
        <h2>Lean idioms: rewriting and cases</h2>
        <p>
          Lean&apos;s <code>rw</code> tactic is a convenient surface form of
          equality elimination. It uses equality evidence to replace one side by
          the other in the goal.
        </p>
        <LeanBlock
          module="InductiveTypes.EqualityAsInductiveFamily"
          anchor="rewrite"
        />
        <p>
          Since equality has only the reflexivity constructor, reasoning by
          cases on equality evidence reduces the problem to the reflexive case.
          In that case, both terms are the same, and the remaining goal is
          usually solved by <code>rfl</code>.
        </p>
        <LeanBlock
          module="InductiveTypes.EqualityAsInductiveFamily"
          anchor="symmetry"
        />
      </section>
    </>
  ),
};
