import type { Book } from "../types";
import { chapters } from "./chapters";
import { chapter as preface } from "./chapters/preface";

export const specificationOrientedProgrammingBook: Book = {
  slug: "specification-oriented-programming",
  title:
    "Specification-Oriented Programming in Lean: An Algebraic JSON Validator",
  preface,
  chapters,
};
