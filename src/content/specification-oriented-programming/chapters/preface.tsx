import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "preface",
  title: "Preface",
  quote: "“A place for everything, and everything in its place.”",
  quoteSource: "Isabella Beeton, The Book of Household Management",
  body: (
    <section>
      <h2>About This Book</h2>
      <p>
        We build one Lean project step-by-step. We begin with a trusted
        registration domain and a direct validator for exactly one JSON
        specification. Each later stage isolates a piece of repetition or a
        missing guarantee, then introduces only the abstraction needed to
        address it.
      </p>
      <p>
        The direct decoder first becomes a small validation computation that
        reads one JSON value and may fail. Next, a typed primitive schema
        records the Lean value each successful JSON check constructs. Then,
        closed records construct nested products; local properties refine
        strings and natural numbers. Later, arrays contain repeated values and
        variants have constructors. The completed package compiles a schema into
        a JSON decoder that constructs a typed value, with every design choice
        motivated by the stage before it.
      </p>
    </section>
  ),
};
