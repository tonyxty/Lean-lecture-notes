import type { Chapter } from "../../types";
import { chapter as commandElaboration } from "./command-elaboration";
import { chapter as coreObjects } from "./core-objects";
import { chapter as localProbes } from "./local-probes";
import { chapter as metaCore } from "./meta-core";
import { chapter as monadTransformers } from "./monad-transformers";
import { chapter as parsing } from "./parsing";
import { chapter as sourceJourney } from "./source-journey";
import { chapter as tactic } from "./tactic";
import { chapter as termElaboration } from "./term-elaboration";
import { chapter as wrappingUp } from "./wrapping-up";

export const chapters: Chapter[] = [
  monadTransformers,
  coreObjects,
  sourceJourney,
  localProbes,
  parsing,
  commandElaboration,
  termElaboration,
  metaCore,
  tactic,
  wrappingUp,
];
