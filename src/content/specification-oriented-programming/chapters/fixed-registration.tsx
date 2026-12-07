import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "fixed-registration",
  title: "A Fixed Registration Decoder",
  sourceModule: "LeanJsonValidator.Stages.Stage02FixedRegistration",
  body: (
    <>
      <section>
        <p>
          This chapter implements a direct decoder for registrations. A JSON
          object maps string keys to JSON values; each key-value pair is a
          field. This decoder accepts a closed object with exactly four fields,
          whose keys are <code>name</code>, <code>email</code>,{" "}
          <code>attendance</code>, and <code>sessions</code>, then checks each
          nested value with explicit pattern matching. Its result is{" "}
          <code>Option Registration</code>: <code>some Registration</code>{" "}
          contains a trusted domain value, and <code>none</code> represents a
          rejected JSON value. The decoder uses one shared helper for tagged
          values: a closed object with a <code>tag</code> field whose value is a
          string and a <code>payload</code> field.
        </p>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage02FixedRegistration"
          anchor="registration-json"
        />
      </section>

      <section>
        <h2>One Tagged-Value Shape</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage02FixedRegistration"
          anchor="tag-and-payload"
        />
        <p>
          Every tagged value goes through this one function. A null payload is
          not a second JSON shape; it is a special payload case. Arrival days,
          meal choices, and sessions accept a known tag only when the extracted
          payload is <code>null</code>. Attendance uses the same result,
          accepting either a nonempty zoom-ID payload for{" "}
          <code>&quot;remote&quot;</code> or an <code>&quot;onSite&quot;</code>{" "}
          payload with <code>arrival</code> and <code>meals</code> fields.
        </p>
      </section>

      <section>
        <h2>Turning a JSON String into a Nonempty String</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage02FixedRegistration"
          anchor="nonempty-string"
        />
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage02FixedRegistration"
          anchor="decidable"
        />
        <p>
          The expression <code>value == &quot;&quot;</code> uses{" "}
          <code>BEq String</code>, an executable comparison that returns a{" "}
          <code>Bool</code>. By contrast, <code>value = &quot;&quot;</code> is a
          proposition. These are separate interfaces: merely having both does
          not make an arbitrary <code>==</code> comparison mean propositional
          equality.
        </p>

        <p>
          As the source listing shows, <code>DecidableEq</code> returns a{" "}
          <code>Decidable</code> result for each equality proposition: a
          decision paired with a certificate.
          <code>isTrue h</code> says the procedure accepted a proposition{" "}
          <code>p</code> and carries <code>h : p</code>; <code>isFalse h</code>{" "}
          says it rejected <code>p</code> and carries a proof that{" "}
          <code>p</code> is impossible. It makes <code>decide (a = b)</code>{" "}
          produce a Boolean whose result corresponds to <code>a = b</code>;{" "}
          <code>LawfulBEq</code> is the contract that connects <code>BEq</code>{" "}
          to equality.
        </p>

        <p>
          Lean uses that decision computationally to choose an <code>if</code>{" "}
          branch. For <code>if nonempty : value ≠ &quot;&quot; then</code>, the
          successful branch also receives the matching certificate as{" "}
          <code>nonempty</code>, the proof needed to construct a{" "}
          <code>NonemptyString</code>.
        </p>
      </section>

      <section>
        <h2>Constructing a Registration</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage02FixedRegistration"
          anchor="validate-registration"
        />
        <p>
          <code>attendance?</code> constructs the matching{" "}
          <code>Attendance</code> constructor, and <code>chosenSessions?</code>{" "}
          decodes each session before establishing that the list is nonempty and
          contains no duplicates. Only when all four top-level decoders succeed
          can Lean construct the <code>Registration</code> record. Missing or
          extra fields, unknown tags, empty strings, empty session lists, and
          duplicate sessions all produce <code>none</code>.
        </p>
        <p>
          The public boundary is{" "}
          <code>validateRegistration : Lean.Json → Option Registration</code>.
          <code>validateText : String → Option Registration</code> first parses
          JSON text and then calls that decoder, returning <code>none</code>{" "}
          when parsing fails.
        </p>
      </section>
    </>
  ),
};
