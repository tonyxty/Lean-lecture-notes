import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "nested-types",
  title: "Nested Structures and Inductives",
  sourceModule: "LeanJsonValidator.Stages.Stage10NestedTypes",
  body: (
    <>
      <section>
        <h2>A Recursive Meta Function</h2>
        <p>
          <code>schemaFor</code> now calls an explicitly <code>partial</code>{" "}
          recursive meta function. It follows a named field type: primitive
          types map to primitive schemas, a nested structure maps to an object,
          and an inductive type maps to a tagged variant.
        </p>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage10NestedTypes"
          anchor="schema-term"
        />
      </section>

      <section>
        <h2>Objects and Constructor Payloads</h2>
        <p>
          Nested structures become JSON objects. For an inductive constructor,
          no fields mean a <code>null</code> payload, one field uses that
          field's schema directly, and several named fields become an object
          payload.
        </p>
      </section>

      <section>
        <h2>A Nested Registration</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage10NestedTypes"
          anchor="nested-registration"
        />
        <p>
          The <code>onSite</code> constructor is the second alternative, so its
          value begins <code>.inr (.inl ...)</code>. Its location payload is the
          nested product built from the <code>Location</code> object fields.
        </p>
      </section>

      <section>
        <h2>Rejected Boundaries</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage10NestedTypes"
          anchor="malformed"
        />
        <p>
          The nested location object is missing its <code>city</code> field, so
          the complete registration is rejected. The generator also rejects
          parameters, universes, indices, inherited fields, anonymous binders in
          multi-field constructors, and unsupported types. A recursive named
          type can make this partial generator keep unfolding until Lean itself
          fails, for example with a stack overflow.
        </p>
      </section>
    </>
  ),
};
