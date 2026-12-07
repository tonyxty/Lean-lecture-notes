import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "preface",
  title: "Preface",
  quote:
    "“From so simple a beginning endless forms most beautiful and most wonderful have been, and are being, evolved.”",
  quoteSource: "Charles Darwin, On the Origin of Species",
  body: (
    <>
      <section>
        <h2>Inductive types in theory and practice</h2>
        <p>
          Inductive types let us design data by stating exactly how values can
          be built. This is a mathematical idea, and it is also a programming
          technique: once the constructors are chosen, the general principle of
          inductive types tells the implementation which values are possible,
          how functions may consume them, and how to compute with those values.
        </p>
        <p>
          We use Lean for the examples in this course, but the ideas and
          techniques described here apply in any dependently-typed language with
          inductive types.
        </p>
        <p>
          Each inductive type has four connected aspects: its formation rule;
          its constructors, also called introduction rules; its elimination
          rules; and its computation rules. We will meet them in recursion over{" "}
          <code>Nat</code>, branching data such as trees, indexed data such as{" "}
          <code>Vec</code>, and propositions such as equality and the order
          relation on natural numbers — themselves also considered types. We
          will also discuss how these aspects of inductive types can guide
          program design.
        </p>
      </section>

      <section>
        <h2>The theory and the implementation</h2>
        <p>
          Type theory and Lean are related but distinct objects. The theory
          gives the mathematical rules: which expressions are types, which terms
          inhabit them, which constructors can build values, and how elimination
          and computation work. Lean is a language and implementation that lets
          us write code governed by those rules in a convenient, user-friendly
          way.
        </p>
        <p>
          Lean provides surface syntax, parses and elaborates it, manages
          libraries, reports errors, and eventually compiles executable code.
          These are essential parts of working in Lean, but they do not
          themselves define what an inductive type is. It is helpful to keep a
          clear mental picture of which layer each concept lives in.
        </p>
      </section>

      <section>
        <h2>Who this book is for</h2>
        <p>
          This book assumes that you have seen and written a little Lean: simple
          definitions and theorems, functions, pattern matching, and perhaps
          basic tactic proofs. It is for readers who can follow such code but
          are not yet clear why its types, constructor cases, and proofs take
          the shapes they do.
        </p>
        <p>
          By the end, you should be able to read and write inductive
          declarations, predict the cases of the functions and proofs they
          permit, and understand the computation rules behind Lean conveniences
          such as <code>cases</code>, <code>rfl</code>, and recursion. You will
          also be able to design data representations that make practical
          operations direct and enforce the relevant invariants through their
          types.
        </p>
      </section>
    </>
  ),
};
