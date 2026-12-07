import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "primitive-properties",
  title: "Primitive Properties",
  sourceModule: "LeanJsonValidator.Stages.Stage07Properties",
  body: (
    <>
      <section>
        <h2>Refining Primitive Shapes</h2>
        <p>
          A property belongs to the primitive value it constrains. These two
          schema constructors store a Boolean predicate and interpret to
          subtypes, so a successful decoder returns both a value and evidence
          that it satisfies the predicate.
        </p>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage07Properties"
          anchor="schema"
        />
      </section>

      <section>
        <h2>Constructing the Refined Value</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage07Properties"
          anchor="compile"
        />
        <p>
          <code>Stage04.liftDecode</code> first converts a JSON primitive
          mismatch into validation failure. After it supplies the decoded value,
          the <code>if valid : property value</code> branch supplies the
          evidence needed by the subtype constructor <code>⟨value, valid⟩</code>
          . A false predicate also rejects the input.
        </p>
      </section>

      <section>
        <h2>A Refined Attendee</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage07Properties"
          anchor="refined-attendee"
        />
        <p>
          The accepted attendee constructs the displayed subtype values for{" "}
          <code>"Ada"</code> and <code>37</code>. An empty name fails{" "}
          <code>nonemptyString</code>, and age <code>17</code> fails{" "}
          <code>adultAge</code>, so both inputs are rejected. These primitive
          schemas can appear in object fields now and can also be reused as
          array item schemas.
        </p>
      </section>

      <div className="box note">
        <h3>Question</h3>
        <p>
          If one generic refinement constructor replaced these two
          primitive-specific constructors, why would its predicate need an
          argument type that depends on <code>schema.interpret</code>?
        </p>
      </div>
    </>
  ),
};
