import {
  InferenceRule,
  InferenceRules,
} from "../../../components/InferenceRule";
import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "inductive-propositions",
  sourceModule: "InductiveTypes.InductivePropositions",
  title: "Inductive Propositions as Evidence",
  quote:
    "“Eliminate all other factors, and the one which remains must be the truth.”",
  quoteSource: "Arthur Conan Doyle, The Sign of the Four",
  body: (
    <>
      <section>
        <h2>Properties as evidence families</h2>
        <p>
          This chapter introduces a new viewpoint rather than a new mechanism.
          An inductive family can describe a property as well as data: its
          constructors build evidence that the property holds, and the
          corresponding elimination rules let us reason from that evidence.
          Under the propositions-as-types reading, a proof is simply a term of
          the corresponding evidence type.
        </p>
        <p>
          The order relation on natural numbers is a good example. For each pair
          of naturals <code>n</code> and <code>m</code>, the proposition{" "}
          <code>n ≤ m</code> is the type of evidence that <code>n</code> is less
          than or equal to <code>m</code>. To define it as an inductive family,
          observe that for a fixed <code>n</code>, the numbers above{" "}
          <code>n</code> are exactly those reachable from <code>n</code> by
          applying successor zero or more times. Zero steps give{" "}
          <code>n ≤ n</code>; one further step takes evidence of{" "}
          <code>n ≤ m</code> to evidence of <code>n ≤ m.succ</code>. These
          observations suggest two introduction rules:
        </p>
        <div className="box">
          <div className="term">
            <strong>Introduction</strong>
            <InferenceRules label="Introduction rules for natural-number order">
              <InferenceRule
                premises={["Γ ⊢ n : Nat"]}
                conclusion="Γ ⊢ refl : n ≤ n"
                label="≤-refl"
              />
              <InferenceRule
                premises={["Γ ⊢ h : n ≤ m"]}
                conclusion="Γ ⊢ step h : n ≤ m.succ"
                label="≤-step"
              />
            </InferenceRules>
          </div>
        </div>
        <p>
          In Lean, these rules are represented by the constructors{" "}
          <code>Nat.le.refl</code> and <code>Nat.le.step</code>. The lower
          number <code>n</code> is held fixed throughout a derivation, while the
          upper number <code>m</code> is the index selected by the constructors.
        </p>
        <LeanBlock
          module="InductiveTypes.InductivePropositions"
          anchor="le-def"
        />
      </section>

      <section>
        <h2>Building order evidence</h2>
        <p>
          These constructors generate proof terms with derivation-tree
          structure. A proof term of type <code>n ≤ m</code> records a
          derivation whose final conclusion is exactly that proposition. For{" "}
          <code>Nat.le</code>, <code>refl</code> is the starting point, and each{" "}
          <code>step</code> increases the number on the right by one.
        </p>
        <p>
          The derivation of <code>2 ≤ 5</code> starts with reflexivity at{" "}
          <code>2</code>, then applies the step rule three times to reach{" "}
          <code>3</code>, <code>4</code>, and <code>5</code>. The nested
          constructors in the Lean term below are that derivation tree written
          as a term.
        </p>
        <LeanBlock
          module="InductiveTypes.InductivePropositions"
          anchor="evidence"
        />
        <p>
          The theorem is the same derivation pattern in general form. Its base
          case supplies reflexivity, because <code>n + 0</code> computes to{" "}
          <code>n</code>. In its step case, <code>n + k.succ</code> computes to{" "}
          <code>(n + k).succ</code>, so <code>.step</code> applies directly to
          the induction hypothesis <code>n ≤ n + k</code>. Conversely, every
          such constructor tree is built from <code>refl</code> followed by some
          number <code>k</code> of <code>step</code> constructors, so the number
          on the right has the form <code>n + k</code>. Thus the generated
          relation agrees with the familiar reachability characterization of
          natural-number order.
        </p>
      </section>

      <section>
        <h2>Reasoning from order evidence</h2>
        <p>
          Technically, reasoning from <code>h : n ≤ m</code> could be called{" "}
          <em>eliminating the evidence</em>, but that phrase might attract
          unnecessary police attention so we avoid it.
        </p>
        <p>
          We now prove the converse direction of the characterization above: if{" "}
          <code>n ≤ m</code>, then <code>m = n + k</code> for some{" "}
          <code>k</code>.
        </p>
        <LeanBlock
          module="InductiveTypes.InductivePropositions"
          anchor="le-elimination"
        />
        <p>
          Here we are not inducting on a natural number or another piece of
          data, but on <code>h</code>, a value of the property type{" "}
          <code>n ≤ m</code>. Because this property is defined inductively,
          induction proceeds according to how <code>h</code> was constructed. In
          the reflexive case, <code>m</code> is <code>n</code>, so we choose{" "}
          <code>k = 0</code>. In the step case, the induction hypothesis gives a{" "}
          <code>k</code> such that <code>m = n + k</code>; after one more step,
          the number on the right is <code>m.succ = n + k.succ</code>.
        </p>
        <p>
          We have written this proof using tactics, but the same induction can
          be expressed as a recursive definition by pattern matching on{" "}
          <code>h</code>. Rewriting <code>exists_add_of_le</code> in that style
          is left as an exercise.
        </p>
      </section>

      <section>
        <h2>Decisions as evidence</h2>
        <p>
          Some propositions, such as comparisons <code>n ≤ m</code> between
          natural numbers, can be decided by computation. A proposition{" "}
          <code>p</code> is decidable when we can compute one of two results:
          evidence <code>hp : p</code>, or a refutation{" "}
          <code>hnp : p → False</code>. Such a decision can be represented by
          the inductive type <code>Decidable p</code>. Its inhabitants are
          evidence that <code>p</code> is decidable: <code>isTrue</code> carries
          evidence of <code>p</code>, while <code>isFalse</code> carries a
          refutation.
        </p>
        <LeanBlock
          module="InductiveTypes.InductivePropositions"
          anchor="decidable"
        />
        <p>
          The order relation on natural numbers is decidable because natural
          numbers can be compared recursively. The case <code>0 ≤ m</code> is
          resolved positively. The case <code>n.succ ≤ 0</code> is resolved
          negatively. The case <code>n.succ ≤ m.succ</code> reduces to the
          smaller comparison <code>n ≤ m</code>. The implementation uses three
          library theorems to construct and transform order evidence. The
          techniques developed above are sufficient to prove each one directly
          from the constructors if needed.
        </p>
        <LeanBlock
          module="InductiveTypes.InductivePropositions"
          anchor="decide-le"
        />
        <p>
          In the second case, a positive natural cannot be at most zero. After
          assuming evidence of this inequality, <code>cases h</code> produces no
          branches: neither <code>refl</code> nor <code>step</code> can produce
          evidence whose number on the right is zero. With no possible cases
          remaining, Lean closes the goal automatically by{" "}
          <em>ex falso quodlibet</em>: from a contradiction, anything follows.
        </p>
        <div className="box checkpoint">
          <p>
            An inductive family can describe a property as well as data. Its
            constructors build evidence that the property holds, and induction
            lets us reason from the structure of that evidence.
          </p>
        </div>
      </section>
    </>
  ),
};
