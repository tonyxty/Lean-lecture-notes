import { LeanBlock } from "../../../components/LeanBlock";
import type { Chapter } from "../../types";

export const chapter: Chapter = {
  slug: "validation-monad",
  title: "A Validation Monad",
  sourceModule: "LeanJsonValidator.Stages.Stage03ValidateM",
  body: (
    <>
      <section>
        <h2>Where the Direct Decoder Starts to Repeat Itself</h2>
        <p>
          The direct decoder handles the registration directly, and that is the
          right first implementation. Its cost becomes visible as soon as one
          decoder calls another: a nested JSON value must be passed explicitly,
          every successful <code>Option</code> result needs another{" "}
          <code>match</code>, and every unsuccessful branch manually returns{" "}
          <code>none</code>.
        </p>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage02FixedRegistration"
          anchor="attendance"
        />
        <p>
          Here <code>zoomId</code> and <code>payload</code> are JSON values
          passed to the next decoder by hand. The larger registration decoder
          repeats the same pattern while looking up the values for several
          object keys. This is not a problem with the registration rules. It is
          repeated plumbing for two effects that all of these decoders share:
          reading a current JSON value and stopping when a check fails.
        </p>
      </section>

      <section>
        <h2>Make the Effects Explicit</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage03ValidateM"
          anchor="validate-m"
        />
        <p>
          <code>ReaderM Lean.Json</code> supplies the current JSON value as
          context. A decoder can obtain it with <code>read</code> instead of
          receiving another explicit argument.
          <code>OptionT</code> adds the other effect: a rejected JSON value
          becomes <code>none</code>, and the rest of a computation is skipped.
          Together they turn those two repeated conventions into the ordinary
          behaviour of <code>do</code> notation. Running a validator still has
          the boundary type <code>Lean.Json → Option α</code>.
        </p>
      </section>

      <section>
        <h2>Carry Context and Lookup Failure</h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage03ValidateM"
          anchor="context-and-lookup"
        />
        <p>
          <code>validate</code> runs a nested validator with another JSON value
          as its reader context.
          <code>valueAtKey</code> turns an object-key lookup into a{" "}
          <code>ValidateM</code> computation: <code>some value</code> continues,
          while <code>none</code> becomes failure in the <code>OptionT</code>{" "}
          layer.
          <code>tagAndPayload</code> reads the current value and accepts an
          object only when it has exactly two fields: one whose key is{" "}
          <code>"tag"</code> and one whose key is <code>"payload"</code>. A
          non-string tag value, an extra field, or a non-object also selects{" "}
          <code>failure</code>.
        </p>
      </section>

      <section>
        <h2>
          Sequencing with <code>do</code>
        </h2>
        <LeanBlock
          module="LeanJsonValidator.Stages.Stage03ValidateM"
          anchor="registration"
        />
        <p>
          The <code>do</code> notation now exposes the happy path without hiding
          the checks. Every <code>←</code> continues only with a successful
          result. If an object has a field with an undeclared key, a required
          key is absent, or one nested decoder rejects its input, the rest of
          this computation is skipped and the result is <code>none</code>. The
          final <code>pure</code> constructs the trusted registration only after
          every check has succeeded.
        </p>
        <div className="box note">
          <h3>Still one fixed shape</h3>
          <p>
            This stage intentionally introduces no generic <code>Schema</code>.
            The functions still describe registrations directly. The validation
            monad removes repeated JSON plumbing first; the next stage can then
            separate a reusable JSON description from its interpreter.
          </p>
        </div>
      </section>
    </>
  ),
};
