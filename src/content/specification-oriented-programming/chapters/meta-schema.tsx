import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "meta-schema",
  title: "Generating Schemas from Structures",
  sourceModule: "LeanJsonValidator.Stages.Stage09MetaSchema",
  body: (
    <>
      <section>
        <h2>A Command That Generates a Schema</h2>
        <p>
          The schema language is itself Lean data, so a command elaborator can
          create a schema from a structure declaration. The command accepts a
          structure name and the name of the definition to generate.
        </p>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage09MetaSchema"
          anchor="syntax"
        />
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage09MetaSchema"
          anchor="generated"
        />
      </section>

      <section>
        <h2>Discovering Direct Fields</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage09MetaSchema"
          anchor="elab"
        />
        <p>
          The elaborator resolves the name, inspects the structure metadata,
          discovers its direct fields, maps their types to primitive schemas,
          and emits an object schema.
          <code>getStructureFieldsFlattened</code> is the field-discovery
          helper; Lean's own <code>ToJson</code>/<code>FromJson</code> deriving
          code uses the same helper.
        </p>
        <p>
          The supported inputs are non-universe-polymorphic, non-parameterized
          structures with direct <code>String</code>, <code>Nat</code>, or{" "}
          <code>Bool</code> fields. Inherited and subobject fields are rejected.
        </p>
      </section>

      <section>
        <h2>Generated Schema, Product Result</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage09MetaSchema"
          anchor="generated-value"
        />
        <p>
          <code>generatedRegistrationSchema</code> is still a{" "}
          <code>Schema</code>. Its decoder constructs the nested product shown
          above; it does not construct an instance of{" "}
          <code>GeneratedRegistration</code>.
        </p>
      </section>
    </>
  ),
};
