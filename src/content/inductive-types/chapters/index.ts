import type { Chapter } from "../../types";
import { chapter as constructorDiscriminationAndInjectivity } from "./constructor-discrimination-and-injectivity";
import { chapter as constructors } from "./constructors";
import { chapter as elimination } from "./elimination";
import { chapter as equalityAsInductiveFamily } from "./equality-as-inductive-family";
import { chapter as indexedInductiveFamilies } from "./indexed-inductive-families";
import { chapter as inductivePropositions } from "./inductive-propositions";
import { chapter as ruleGeneration } from "./rule-generation";
import { chapter as typesAndJudgments } from "./types-and-judgments";
import { chapter as wellFoundedRecursion } from "./well-founded-recursion";

export const chapters: Chapter[] = [
  typesAndJudgments,
  constructors,
  elimination,
  ruleGeneration,
  indexedInductiveFamilies,
  inductivePropositions,
  equalityAsInductiveFamily,
  constructorDiscriminationAndInjectivity,
  wellFoundedRecursion,
];
