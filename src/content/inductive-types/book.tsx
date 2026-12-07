import type { Book } from "../types";
import { chapters } from "./chapters";
import { chapter as preface } from "./chapters/preface";

export const inductiveTypesBook: Book = {
  slug: "inductive-types",
  title: "Inductive Types: Fundamentals and Programming Practice",
  preface,
  chapters,
};
