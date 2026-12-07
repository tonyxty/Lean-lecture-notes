import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "schema-language",
  title: "A Typed Primitive Schema",
  sourceModule: "LeanJsonValidator.Stages.Stage04Schema",
  body: (
    <>
      <section>
        <h2>Repeated Primitive Checks</h2>
        <p>
          The validation monad improved the control flow of the fixed
          registration decoder, but it still writes each primitive JSON check by
          hand. A string decoder reads the current value, checks that it is a
          JSON string, and returns a Lean <code>String</code>. The boolean and
          natural-number cases follow the same shape, but promise different Lean
          results. We need a description that puts that promise next to the JSON
          shape.
        </p>
        <p>
          Instead of a single untyped schema type, this stage indexes a schema
          by the type it constructs. The index prevents a schema for JSON
          strings from being treated as though it produced a <code>Nat</code>.
        </p>
      </section>

      <section>
        <h2>A Schema Carries Its Result Type</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage04Schema"
          anchor="schema"
        />
        <p>
          The constructor after the colon gives the exact result of successful
          decoding. JSON <code>null</code> has no informative Lean payload, so
          its schema produces <code>Unit</code> and the value <code>()</code>.
          The other primitive schemas produce <code>Bool</code>,{" "}
          <code>String</code>, and <code>Nat</code> respectively. This is an
          algebraic description of a JSON shape and the Lean value that shape
          can justify.
        </p>
      </section>

      <section>
        <h2>Compile into the Existing Validation Monad</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage04Schema"
          anchor="compile"
        />
        <p>
          The result type of <code>compile</code> follows from the schema index:{" "}
          <code>compile .string</code> has type <code>ValidateM String</code>,
          while <code>compile .natural</code> has type{" "}
          <code>ValidateM Nat</code>.<code>liftDecode</code> lifts a JSON{" "}
          <code>Except</code> decoder into <code>ValidateM</code>: it reads the
          current JSON value, turns an <code>.ok</code> result into the
          constructed value, and turns every <code>.error</code> into validation
          failure. The three primitive branches therefore only choose Lean's
          JSON decoder; <code>OptionT</code> still short-circuits a mismatch.
          The compiler constructs the value promised by the schema.
        </p>
        <div className="box note">
          <h3>Deliberately primitive</h3>
          <p>
            This first typed schema is not recursive. Records, local properties,
            homogeneous arrays, and tagged variants come in later stages.
            Keeping this stage to primitive shapes makes the new type index and
            the reuse of <code>ValidateM</code> visible before those larger
            constructions arrive.
          </p>
        </div>
      </section>
    </>
  ),
};
