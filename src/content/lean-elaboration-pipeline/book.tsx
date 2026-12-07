import type { Book } from "../types";
import { chapters } from "./chapters";
import { chapter as preface } from "./chapters/preface";

export const leanElaborationPipelineBook: Book = {
  slug: "lean-elaboration-pipeline",
  title:
    "The Journey of Source Text: An Overview of the Lean Elaboration Pipeline",
  preface,
  chapters,
};
