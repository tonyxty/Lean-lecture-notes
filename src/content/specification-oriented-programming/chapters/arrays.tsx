import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "arrays",
  title: "Homogeneous Arrays",
  sourceModule: "LeanJsonValidator.Stages.Stage08Arrays",
  body: (
    <>
      <section>
        <h2>One Schema for Every Item</h2>
        <p>
          An array schema contains the schema for each of its items. Its
          interpretation is a Lean list, and its compiler delegates every JSON
          item to the same recursive validator.
        </p>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage08Arrays"
          anchor="schema"
        />
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage08Arrays"
          anchor="compile"
        />
      </section>

      <section>
        <h2>Refined Attendees</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage08Arrays"
          anchor="refined-attendees"
        />
        <p>
          The expected result is a complete list of the subtype-containing
          values built for each attendee. The array layer does not discard the
          evidence already constructed by the refined string and natural-number
          schemas.
        </p>
      </section>

      <section>
        <h2>Failure Propagates Through the Array</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage08Arrays"
          anchor="invalid-attendees"
        />
        <p>
          The second item fails the nonempty-name predicate. Because{" "}
          <code>mapM</code> propagates that failure, decoding the complete JSON
          array fails rather than returning a partial list.
        </p>
      </section>
    </>
  ),
};
