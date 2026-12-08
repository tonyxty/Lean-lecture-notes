import type { Chapter } from "../../types";
import { traceSteps } from "../components/trace-steps";

export const chapter: Chapter = {
  slug: "source-journey",
  sourceModule: "PipelineExamples.SourceJourney",
  title: "The journey of source text",
  quote: "「千里之行，始於足下。」",
  quoteLanguage: "zh-Hant",
  quoteTranslation: "“A journey of a thousand li begins beneath one’s feet.”",
  quoteSource: "Laozi, Tao Te Ching, ch. 64",
  body: (
    <>
      <section>
        <h2>The trace</h2>
        <div className="box trace-list">
          {traceSteps.map((step) => (
            <div className="term" key={step.stage}>
              <strong>{step.stage}</strong>
              <span>
                <b>{step.artifact}</b>
                <br />
                {step.point}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  ),
};
