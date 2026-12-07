import Link from "next/link";
import {
  InferenceRule,
  InferenceRules,
} from "../../../components/InferenceRule";
import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "elimination",
  sourceModule: "InductiveTypes.Elimination",
  title: "Consuming Data with Eliminators",
  quote: "“The past is never dead. It’s not even past.”",
  quoteSource: "William Faulkner, Requiem for a Nun",
  body: (
    <>
      <section>
        <h2>Elimination rules describe how to use values</h2>
        <p>
          Introduction rules describe how values of an inductive type are built.
          Elimination rules describe how to define a function out of that type.
        </p>
        <p>
          In the simplest case, this amounts to case splitting. To define a
          function out of <code>Command</code>, for example, we give one case
          for each of its constructors; each case may use the data carried by
          that constructor.
        </p>
        <p>
          A recursive constructor adds something new. When a constructor
          contains a smaller value of the same type, its case can also use the
          result obtained from that value. This extends case splitting with
          recursion and induction. Natural numbers are a prototypical example of
          this recursive pattern, so we will study their elimination rules in
          detail.
        </p>
      </section>

      <section>
        <h2>
          Non-dependent elimination for <code>Nat</code>
        </h2>
        <p>
          We have already illustrated how to define natural numbers as an
          inductive type with <code>MyNat</code>. From now on, we use
          Lean&apos;s built-in <code>Nat</code>, which has the same constructor
          shape and many useful operations already defined for us.
        </p>
        <LeanBlock
          module="InductiveTypes.Elimination"
          anchor="nat-definition"
        />
        <p>
          We start with the simpler, non-dependent form of its elimination rule,
          where we construct a function that takes a <code>Nat</code> and
          produces values in one fixed type <code>α</code>. To define such a
          function, choose a value for zero and a step function that turns the
          result already computed for <code>n</code> into a result for{" "}
          <code>Nat.succ n</code>. The computation rules say how this function
          behaves on zero and successor.
        </p>
        <div className="box">
          <div className="term">
            <strong>Elimination (non-dependent)</strong>
            <InferenceRules label="Non-dependent elimination rule for natural numbers">
              <InferenceRule
                premises={[
                  "Γ ⊢ α : Type",
                  "Γ ⊢ z : α",
                  "Γ, n : Nat, a : α ⊢ s n a : α",
                  "Γ ⊢ m : Nat",
                ]}
                conclusion="Γ ⊢ rec α z s m : α"
                label="nat-E"
              />
            </InferenceRules>
          </div>
          <div className="term">
            <strong>Computation</strong>
            <InferenceRules label="Computation rules for natural-number recursion">
              <InferenceRule
                premises={[]}
                conclusion="rec α z s zero ≡ z"
                label="zero-β"
              />
              <InferenceRule
                premises={[]}
                conclusion="rec α z s (Nat.succ n) ≡ s n (rec α z s n)"
                label="succ-β"
              />
            </InferenceRules>
          </div>
        </div>
        <p>
          This is the special case of the general elimination rule, where the
          result type does not depend on the input. As an example, we use it to
          define a function <code>Nat → List Nat</code> that lists the squares
          of the strict predecessors of its input:
        </p>
        <LeanBlock module="InductiveTypes.Elimination" anchor="squares-below" />
        <p>
          The zero case is <code>[]</code>; the successor case receives{" "}
          <code>n</code> and the list already computed for <code>n</code>, and
          prepends <code>n * n</code> to it.
        </p>
        <p>
          Direct use of <code>Nat.rec</code> makes the ingredients in the
          elimination rule explicit, but it is not very readable. Many
          languages, including Lean, provide a more intuitive way to write the
          same operation: <em>pattern matching</em>.
        </p>
        <LeanBlock
          module="InductiveTypes.Elimination"
          anchor="squares-below-by-pattern-matching"
        />
        <p>
          Pattern matching is a powerful syntactic construct that can express
          much more than non-dependent elimination: patterns can be nested, and
          the result type can depend on the input. We will see more
          sophisticated uses of it later in the course. However, keep in mind
          that the Lean elaborator turns pattern matches into direct or indirect
          invocations of elimination rules. The elimination rules are
          fundamental; pattern matching is not.
        </p>
      </section>

      <section>
        <h2>Application: the structural meaning of “least closed”</h2>
        <p>
          The slogan that natural numbers are the “least collection closed under
          zero and successor” has a precise structural meaning. To state it, we
          first package the relevant structure.
        </p>
        <p>
          A <dfn>natural-number algebra</dfn>, or <dfn>Nat-algebra</dfn> for
          short, packages a type, called its <em>carrier</em>, together with a
          chosen zero element and a chosen successor operation.
          <code>Nat</code> has a canonical Nat-algebra structure, which we call{" "}
          <code>natAlgebra</code>. For any Nat-algebra <code>A</code>,
          non-dependent elimination defines a canonical function{" "}
          <code>foldNat A : Nat → A.carrier</code>: it sends <code>0</code> to{" "}
          <code>A.zero</code> and sends <code>Nat.succ n</code> to{" "}
          <code>A.succ (foldNat A n)</code>.
        </p>
        <LeanBlock module="InductiveTypes.Elimination" anchor="nat-algebra" />
        <p>
          It is natural to consider maps between Nat-algebras that preserve
          their chosen zero elements and successor operations. A{" "}
          <dfn>Nat-algebra homomorphism</dfn> from <code>A</code> to{" "}
          <code>B</code> is a function <code>f : A.carrier → B.carrier</code>{" "}
          with <code>f A.zero = B.zero</code> and{" "}
          <code>f (A.succ n) = B.succ (f n)</code> for every{" "}
          <code>n : A.carrier</code>. There exists a unique Nat-algebra
          homomorphism from <code>natAlgebra</code> to every Nat-algebra.
          Non-dependent elimination constructs <code>foldNat A</code>, and its
          computation rules show that this function is a Nat-algebra
          homomorphism. The next block names the homomorphism condition and
          proves this existence claim.
        </p>
        <LeanBlock
          module="InductiveTypes.Elimination"
          anchor="nat-algebra-hom"
        />
        <p>
          The remaining half is uniqueness: for any Nat-algebra homomorphism{" "}
          <code>f : Nat → A</code>, we must show <code>f n = foldNat A n</code>{" "}
          for every <code>n</code>. This requires dependent elimination, so we
          defer it until after the next section.
        </p>
      </section>

      <section>
        <h2>Dependent elimination lets the result types vary</h2>
        <p>
          The non-dependent elimination rule defines functions into a fixed
          result type <code>α</code>; it is the special case of dependent
          elimination in which <code>C n</code> is <code>α</code> for every{" "}
          <code>n</code>. Dependent elimination allows the result to vary in a
          family <code>C : Nat → Type</code>, called the <dfn>motive</dfn>, and
          constructs a function that sends each <code>n</code> to a value of
          type <code>C n</code>. The successor case receives the result already
          computed for <code>n</code>, in type <code>C n</code>, and turns it
          into the result for <code>Nat.succ n</code> in type{" "}
          <code>C (Nat.succ n)</code>.
        </p>
        <div className="box">
          <div className="term">
            <strong>Elimination</strong>
            <InferenceRules label="Dependent elimination rule for natural numbers">
              <InferenceRule
                premises={[
                  "Γ ⊢ C : Nat → Type",
                  "Γ ⊢ z : C 0",
                  "Γ, n : Nat, ih : C n ⊢ s n ih : C (Nat.succ n)",
                  "Γ ⊢ m : Nat",
                ]}
                conclusion="Γ ⊢ rec C z s m : C m"
                label="nat-E"
              />
            </InferenceRules>
          </div>
          <div className="term">
            <strong>Elimination (in Lean)</strong>
            <div>
              <LeanBlock module="InductiveTypes.Elimination" anchor="nat-rec" />
            </div>
          </div>
        </div>
        <aside className="remark" aria-label="Remark">
          <div className="remark-title">Remark</div>
          <p>
            Lean writes <code>Sort</code> in its full signature; it is a
            technical generalization of the <code>Type</code> used in this
            discussion.
          </p>
        </aside>
        <p>
          To see why motives matter, we need an example of a type family over{" "}
          <code>Nat</code>.<code>Vec α n</code> is the type of vectors
          containing exactly <code>n</code> elements of type <code>α</code>. It
          is an example of an <em>inductive family</em>. We will discuss
          inductive families in greater detail in{" "}
          <Link href="/inductive-types/indexed-inductive-families">
            Indexed Inductive Families
          </Link>
          . For now, it is sufficient to know that it behaves like{" "}
          <code>List α</code>: it has two constructors <code>cons</code> and{" "}
          <code>nil</code> whose signatures determine the length index.
        </p>
        <LeanBlock
          module="InductiveTypes.Elimination"
          anchor="vec-definition"
        />
        <p>
          Now take <code>C n</code> to be <code>Vec Nat n</code>.
          <code>squaresBelowVecByRec</code> applies <code>Nat.rec</code>{" "}
          directly, with this family as its motive.
          <code>squaresBelowVec</code> is the same function written with pattern
          matching.
        </p>
        <LeanBlock module="InductiveTypes.Elimination" anchor="vec-squares" />
        <p>
          We defined a <code>Repr</code> instance for <code>Vec</code> so that{" "}
          <code>#eval</code> prints vectors using <code>.cons</code> and{" "}
          <code>.nil</code>. Its implementation is outside our present scope,
          but interested readers can inspect it in the source file.
        </p>
        <p>
          Look at the successor branch of <code>squaresBelowVecByRec</code>: its
          recursive result <code>previous</code> has type <code>Vec Nat n</code>
          ; <code>Vec.cons</code> adds the new square and produces the required{" "}
          <code>Vec Nat (Nat.succ n)</code>. The index change is visible in the
          constructor&apos;s type.
        </p>
      </section>

      <section>
        <h2>Induction is dependent elimination into propositions</h2>
        <p>
          If we think about the signature of <code>Nat.rec</code> carefully, we
          will notice that it has exactly the same form as the usual induction
          on natural numbers. In fact, by choosing the motive to be a family of
          propositions, we recover mathematical induction for natural numbers.
        </p>
        <p>
          To make this idea concrete, consider <code>0 + n = n</code>. Built-in
          addition recurses on its second argument, <code>n</code>, so this
          proposition has exactly the zero and successor cases that induction
          requires. We first write the proof with pattern matching, then write
          the same argument using the <code>induction</code> tactic.
        </p>
        <LeanBlock module="InductiveTypes.Elimination" anchor="zero-add" />
        <p>
          The motive is <code>fun n =&gt; 0 + n = n</code>. Its zero branch
          computes immediately. In the pattern-matching proof, the recursive
          call establishes the motive for <code>n</code>; in the tactic proof,{" "}
          <code>induction</code> supplies the same result as <code>ih</code>.
          <code>congrArg f h</code> applies <code>f</code> to an equality{" "}
          <code>h : x = y</code>, producing <code>f x = f y</code>. In the
          successor case, applying <code>congrArg Nat.succ</code> to the proof
          for <code>n</code> gives <code>Nat.succ (0 + n) = Nat.succ n</code>.
          This is definitionally the desired conclusion according to the
          definition of <code>Nat.add</code>.
        </p>
        <p>
          We now return to the uniqueness claim deferred in the Nat-algebra
          section. For any Nat-algebra homomorphism <code>f : Nat → A</code>, we
          show <code>f n = foldNat A n</code> by induction on <code>n</code>.
        </p>
        <LeanBlock
          module="InductiveTypes.Elimination"
          anchor="nat-algebra-uniqueness"
        />
        <p>
          Together with the existence result for <code>foldNat A</code>, this
          shows that there is a unique Nat-algebra homomorphism from{" "}
          <code>Nat</code> to <code>A</code>, for any Nat-algebra <code>A</code>
          . For readers with category theory background, this says that{" "}
          <code>natAlgebra</code> is the initial Nat-algebra.
        </p>
        <p>
          Natural numbers have served as our guiding example, but the same
          pattern applies to every inductive type: its constructors determine
          how values are built, and its elimination and computation rules
          determine how they can be consumed. The next chapter examines how Lean
          derives this package from an inductive declaration.
        </p>
      </section>
    </>
  ),
};
