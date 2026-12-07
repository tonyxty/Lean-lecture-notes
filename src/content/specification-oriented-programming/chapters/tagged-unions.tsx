import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "tagged-unions",
  title: "Tagged Unions",
  sourceModule: "LeanJsonValidator.Stages.Stage06Variants",
  body: (
    <>
      <section>
        <h2>Alternatives Beside Object Fields</h2>
        <p>
          An object schema holds required fields; a union schema holds tagged
          alternatives. They join <code>Schema</code> in one mutually inductive
          definition, so the payload of an alternative can itself be any schema.
        </p>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage06Variants"
          anchor="schema"
        />
      </section>

      <section>
        <h2>Interpreting a Choice</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage06Variants"
          anchor="interpret"
        />
        <p>
          <code>variant</code> delegates its result type to its alternatives. An
          empty union has type <code>Empty</code>; each alternative contributes
          its payload type on the left of a sum and leaves the remaining
          alternatives on the right.
        </p>
      </section>

      <section>
        <h2>Tag and Payload</h2>
        <p>
          A variant is encoded as a JSON object with a <code>"tag"</code> field
          and a <code>"payload"</code> field. The compiler extracts those
          values, then walks the declared alternatives until it finds the
          matching tag.
        </p>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage06Variants"
          anchor="compile"
        />
        <p>
          A payload is decoded by the selected payload schema. Reaching{" "}
          <code>empty</code> means that no tag matched, so an unknown tag fails.
        </p>
      </section>

      <section>
        <h2>Attendance Choices</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage06Variants"
          anchor="attendance"
        />
        <p>
          The day and meal choices use null payloads, while{" "}
          <code>onSiteInfo</code> is a closed object with <code>arrival</code>{" "}
          and <code>meals</code> fields. At the outer level, <code>remote</code>{" "}
          carries a string and <code>onSite</code> carries that object. The
          source abbreviates the nested sum as <code>AttendanceValue</code>:{" "}
          <code>remoteValue</code> selects its first branch, while{" "}
          <code>onSiteValue</code> first moves to the second branch and then
          selects it.
        </p>
      </section>
    </>
  ),
};
