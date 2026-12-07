import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "typed-registration",
  title: "The Typed Registration Domain",
  sourceModule: "LeanJsonValidator.Stages.Stage01Domain",
  body: (
    <>
      <section>
        <p>
          Our running example is registration for a Lean summer school. Before
          reading external JSON, it is tempting to store every field in one
          loose record. That representation is easy to write, but it gives no
          useful guarantee about the values it holds.
        </p>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage01Domain"
          anchor="bad-registration"
        />
        <p>
          This value typechecks even though the name, email, zoom ID, and
          session list are empty. It also claims that the attendee is remote
          while retaining on-site arrival and meal information. The type has no
          way to describe which combinations are meaningful.
        </p>
      </section>

      <section>
        <h2>Invariants Inside the Domain</h2>
        <p>
          We instead describe the application data itself. Lean makes the
          attendance alternatives and session choices explicit constructors,
          then records the facts needed for values that the rest of the
          application may trust.
        </p>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage01Domain"
          anchor="registration"
        />
        <p>
          These are dependent types: the type of a later field refers to the
          value of an earlier field. In <code>NonemptyString</code>, the proof
          field has type <code>value ≠ &quot;&quot;</code>; in{" "}
          <code>ChosenSessions</code>, the proofs refer to that exact{" "}
          <code>values</code> list. The stored evidence therefore describes this
          particular string or list, not an unrelated Boolean checked somewhere
          else.
        </p>
        <p>
          Requiring a <code>Registration</code> makes invalid states unavailable
          to downstream functions. A caller cannot construct a remote attendee
          without a nonempty zoom ID, an on-site attendee cannot omit arrival or
          meals, and an empty or duplicate session selection cannot inhabit{" "}
          <code>ChosenSessions</code>. The remaining work is at the boundary:
          JSON must be checked before it can be turned into one of these trusted
          values.
        </p>
        <div className="box note">
          <h3>Boundary</h3>
          <p>
            The module <code>LeanJsonValidator.Stages.Stage01Domain</code> only
            models trusted data. Dependent types let the model enforce validity
            at the type level, so application code does not have to repeatedly
            defend against the invalid record shown above. It has no parser and
            no JSON checker yet. The next stage implements a simple boundary
            check directly.
          </p>
        </div>
      </section>
    </>
  ),
};
