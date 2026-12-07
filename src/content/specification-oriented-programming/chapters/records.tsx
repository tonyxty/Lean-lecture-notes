import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "records",
  title: "Closed Required Records",
  sourceModule: "LeanJsonValidator.Stages.Stage05Records",
  body: (
    <>
      <section>
        <h2>Data-first Record Shapes</h2>
        <p>
          <code>Schema</code> is closed syntax for JSON shapes. Its primitive
          nodes describe nulls, booleans, strings, and natural numbers. The{" "}
          <code>object</code> node points to an <code>ObjectSchema</code>: an
          inductive sequence of required JSON object fields.
        </p>
      </section>

      <section>
        <h2>Mutually Inductive Object Schemas</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage05Records"
          anchor="schema"
        />
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage05Records"
          anchor="person-info"
        />
        <p>
          <code>empty</code> ends the required-field sequence. Each{" "}
          <code>field</code> stores a JSON object key, the schema for that
          field's value, and the remaining declarations. The two interpretation
          functions follow this structure directly, so <code>personInfo</code>{" "}
          constructs <code>String × (Nat × Unit)</code>. This structural
          recursion needs no <code>List.foldl</code> helper or separate
          termination argument.
        </p>
      </section>

      <section>
        <h2>Compile Required Fields</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage05Records"
          anchor="compile"
        />
        <p>
          <code>compile</code> accepts an object only when it has exactly the
          declared keys.
          <code>compileFields</code> looks up each required field;{" "}
          <code>valueAtKey</code> fails if its key is missing. It validates each
          value using that field's schema and recurses through the declarations,
          so the nested pairs preserve declaration order.
        </p>
      </section>

      <section>
        <h2>A Nested Registration</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage05Records"
          anchor="registration"
        />
        <p>
          The <code>address</code> schema is the value schema for the{" "}
          <code>address</code> field, so its right-nested product becomes one
          nested product component within <code>registration</code>. The direct
          JSON value is checked against the complete expected Lean product,
          including that nested address component.
        </p>
      </section>
    </>
  ),
};
