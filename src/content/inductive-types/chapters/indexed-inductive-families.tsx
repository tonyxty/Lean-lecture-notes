import Link from "next/link";
import { LeanBlock } from "../../../components/LeanBlock";

import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "indexed-inductive-families",
  sourceModule: "InductiveTypes.IndexedInductiveFamilies",
  title: "Indexed Inductive Families",
  quote: "“A place for everything, and everything in its place.”",
  quoteSource: "Isabella Beeton, The Book of Household Management",
  body: (
    <>
      <section>
        <h2>Parameters are uniform; indices refine</h2>
        <p>
          The earlier binary-tree declaration has a parameter <code>α</code>.
          For every choice of <code>α : Type</code>, it forms{" "}
          <code>MyTree α : Type</code>, and both constructors return that same
          instance: <code>leaf : α → MyTree α</code> and{" "}
          <code>branch : MyTree α → MyTree α → MyTree α</code>. Thus{" "}
          <code>α</code> is fixed uniformly while we construct or consume one
          tree.
        </p>
        <p>
          An indexed family assigns a type to each index. For example,{" "}
          <code>Vec α : Nat → Type</code> assigns a type <code>Vec α n</code> to
          each <code>n : Nat</code>. An <em>index</em> is an argument that
          selects one of these types. Unlike a parameter, it may vary among
          constructors&apos; result types; each constructor&apos;s result type
          specifies which member of the family it produces.
        </p>
        <LeanBlock
          module="InductiveTypes.Elimination"
          anchor="vec-definition"
        />
        <p>
          This is the vector family introduced in{" "}
          <Link href="/inductive-types/elimination">
            Consuming Data with Eliminators
          </Link>
          . Its element type <code>α</code> is a parameter, while its
          natural-number argument is an index.
          <code>nil</code> selects <code>Vec α 0</code>, and <code>cons</code>{" "}
          takes <code>Vec α n</code> to <code>Vec α n.succ</code>. The
          constructor result records the vector&apos;s length.
        </p>
      </section>

      <section>
        <h2>Indices determine possible cases</h2>
        <p>
          Since an index constrains which constructors can produce a value in a
          particular member of the family, pattern matching needs to handle only
          the possible constructor cases.
        </p>
        <LeanBlock
          module="InductiveTypes.IndexedInductiveFamilies"
          anchor="head-tail"
        />
        <p>
          The constructor result indices determine the possible cases for both
          functions. Since the input has type <code>Vec α n.succ</code>,{" "}
          <code>.nil</code> is impossible. In the <code>.cons</code> case,
          matching supplies <code>x : α</code> for <code>head</code> and{" "}
          <code>xs : Vec α n</code> for <code>tail</code>. The type of{" "}
          <code>tail</code> records that removing the first element decreases
          the length by one.
        </p>
        <p>
          For interested readers, this index-sensitive pattern matching is
          backed by the generated dependent eliminator <code>Vec.rec</code>,
          whose motive may depend on both the index and the vector.
        </p>
      </section>

      <section>
        <h2>Basic operations on vectors</h2>
        <p>
          An index selects a member of an inductive family. For <code>Vec</code>
          , the index describes shape—specifically, its length—so operation
          types can state how the shapes of their inputs and outputs are
          related.
          <code>map</code> preserves a vector&apos;s length, while{" "}
          <code>zipWith</code> requires two vectors of the same length and
          preserves that common length.
          <code>append xs ys</code> should contain the elements of{" "}
          <code>xs : Vec α l</code> followed by those of{" "}
          <code>ys : Vec α m</code>, with their total length recorded in its
          type.
        </p>
        <LeanBlock
          module="InductiveTypes.IndexedInductiveFamilies"
          anchor="basic-operations"
        />
        <p>
          <code>zipWith</code> needs no cases for vectors of different lengths:
          its two inputs share the same index, so only <code>.nil</code> with{" "}
          <code>.nil</code> and <code>.cons</code> with <code>.cons</code> are
          possible.
        </p>
        <p>
          The result type of <code>append</code> may look backward. We would
          conventionally write the total length as <code>l + m</code>, but
          addition in Lean is defined by recursion on its second argument, while
          this direct definition of <code>append</code> recurses on the first
          vector. Writing the index as <code>m + l</code> makes these
          computations proceed together: <code>m + 0</code> computes to{" "}
          <code>m</code> in the <code>.nil</code> case, while{" "}
          <code>m + l.succ</code> computes to <code>(m + l).succ</code> in the{" "}
          <code>.cons</code> case.
        </p>
        <p>
          To see these index computations directly, try implementing{" "}
          <code>append</code> yourself. Begin with the conventional result type{" "}
          <code>Vec α (l + m)</code> and recurse on <code>xs</code>; inspect the
          types Lean expects in the <code>.nil</code> and <code>.cons</code>{" "}
          cases. Then change only the result index to <code>Vec α (m + l)</code>{" "}
          and compare how the same cases reduce.
        </p>
        <div className="box checkpoint">
          <p>
            In programming languages without dependent types, properties of
            data—for example, how many elements a list contains—often remain
            implicit contracts between caller and callee. Indexed families can
            make such properties part of the interface, so operations can rely
            on established invariants instead of checking them again.
          </p>
          <p>
            An implicit contract may be claimed but not enforced: the
            implementation can violate it. When the contract is expressed by an
            indexed type, such an implementation is rejected by the type
            checker.
          </p>
        </div>
      </section>

      <section>
        <h2>Packaging an index with its value</h2>
        <p>
          So far, the surrounding type has supplied the index of each vector.
          Sometimes the surrounding context should not fix the index in advance;
          instead, the index should travel with the value. Given a family{" "}
          <code>β : α → Type</code>, a <dfn>sigma type</dfn>, also called a{" "}
          <dfn>dependent sum</dfn>, packages an index <code>a : α</code>{" "}
          together with a member of <code>β a</code>. It is written{" "}
          <code>Σ a : α, β a</code>.
        </p>
        <LeanBlock
          module="InductiveTypes.IndexedInductiveFamilies"
          anchor="sigma-types"
        />
        <p>
          Unlike an ordinary pair, the type of the second component depends on
          the first. An ordinary product is the special case in which the second
          component&apos;s type does not depend on the first. Thus{" "}
          <code>SomeVec α</code> contains a length <code>n</code> together with
          a vector of exactly that length. Correspondingly,{" "}
          <code>somePrimes.fst</code> has type <code>Nat</code>, while{" "}
          <code>somePrimes.snd</code> has type{" "}
          <code>Vec Nat somePrimes.fst</code>.
        </p>
        <p>
          If the family is proposition-valued, say <code>P : α → Prop</code>,
          the corresponding construction is a <dfn>subtype</dfn>, written{" "}
          <code>{"{ a : α // P a }"}</code>: it packages <code>a</code> together
          with evidence of <code>P a</code>. Lean represents this case with{" "}
          <code>Subtype</code> rather than <code>Sigma</code>.
        </p>
      </section>

      <section>
        <h2>Why associativity is more complicated</h2>
        <p>
          Returning to operations where indices remain visible, this additional
          precision affects how familiar laws must be stated. Associativity is
          our first example.
        </p>
        <p>
          For ordinary lists, associativity of append claims{" "}
          <code>(xs ++ ys) ++ zs</code> is equal to{" "}
          <code>xs ++ (ys ++ zs)</code>. Both expressions have type{" "}
          <code>List α</code>, so the equality is well-formed.
        </p>
        <p>
          For our vectors, <code>Vec.append</code> says that appending vectors
          of lengths <code>l</code> and <code>m</code> produces a vector of
          length <code>m + l</code>.
        </p>
        <LeanBlock
          module="InductiveTypes.IndexedInductiveFamilies"
          anchor="append-associativity"
        />
        <p>
          The left-associated expression has type{" "}
          <code>Vec α (n + (m + l))</code>, while the right-associated
          expression has type <code>Vec α ((n + m) + l)</code>.
          <code>Nat.add_assoc</code> proves that these two indices are equal,
          but they are not judgmentally equal. Therefore the proposed equality
          cannot even be stated directly: one side must first be converted to
          the other type using the proof of associativity. We will explain this
          conversion in{" "}
          <Link href="/inductive-types/equality-as-inductive-family">
            Equality as an Inductive Family
          </Link>
          .
        </p>
      </section>
    </>
  ),
};
