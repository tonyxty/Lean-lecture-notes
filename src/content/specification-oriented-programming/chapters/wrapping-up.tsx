import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "wrapping-up",
  sourceModule: "LeanJsonValidator.WrappingUp",
  title: "Wrapping Up",
  body: (
    <>
      <section>
        <h2>Representations Rather Than Original Values</h2>
        <p>
          The present <code>Schema.interpret</code> deliberately gives objects
          and variants algebraic representations: object fields become
          right-nested products, and alternatives become nested sums.
          Consequently, <code>schemaFor</code> produces a <code>Schema</code>{" "}
          whose decoder returns those representations, not an instance of the
          structure or inductive type that the command inspected.
        </p>
        <p>
          Constructing original Lean values does not require changing the
          present schema representation. It requires substantially more meta
          programming: inspect the fields or constructors, generate nested
          pattern matches for the decoded products or sums, and generate
          applications of the corresponding structure or inductive constructors.
          This course does not implement that generated conversion.
        </p>
      </section>

      <section>
        <h2>The General-property Question</h2>
        <p>
          Primitive properties work because their source and target types are
          already known: a string property produces a subtype of{" "}
          <code>String</code>, and a natural-number property produces a subtype
          of <code>Nat</code>. For an arbitrary schema, however, the property
          would need to receive a value of that schema's interpretation.
          Expressing that relationship requires <code>Schema</code> to be
          indexed by a type again.
        </p>
        <LeanBlock module="LeanJsonValidator.WrappingUp" anchor="refine" />
        <p>
          The constructed type now depends on the predicate as well as the
          original schema type. This is a design question for a later iteration,
          not an implemented extension here.
        </p>
      </section>

      <section>
        <h2>Further Design Ideas</h2>
        <p>
          Several practical features would make the generated boundary more
          flexible. Field aliases would need to distinguish a Lean field name
          from the JSON field accepted during decoding and the JSON field
          emitted during encoding. Tagged unions could make their representation
          configurable: the current adjacent <code>tag</code>/
          <code>payload</code> object, an externally tagged object, an
          internally tagged record, or untagged alternatives.
        </p>
        <p>
          Other design choices include optional or defaulted fields, a policy
          for unknown JSON object fields, diagnostic error reports, and an
          explicit treatment of recursive named types. These are ideas for
          future work, not capabilities of the present project. Rust's{" "}
          <a href="https://serde.rs/attributes.html">Serde attributes</a> and
          Python's{" "}
          <a href="https://docs.pydantic.dev/latest/concepts/alias/">
            Pydantic aliases
          </a>{" "}
          and{" "}
          <a href="https://docs.pydantic.dev/latest/concepts/unions/">unions</a>{" "}
          documentation are useful reference points for these trade-offs.
        </p>
      </section>
    </>
  ),
};
