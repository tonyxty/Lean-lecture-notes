import type { Chapter } from "../../types";
import { chapter as indexedSchemaAppendix } from "./appendix-indexed-schema";
import { chapter as arrays } from "./arrays";
import { chapter as fixedRegistration } from "./fixed-registration";
import { chapter as metaSchema } from "./meta-schema";
import { chapter as nestedTypes } from "./nested-types";
import { chapter as primitiveProperties } from "./primitive-properties";
import { chapter as records } from "./records";
import { chapter as schemaLanguage } from "./schema-language";
import { chapter as taggedUnions } from "./tagged-unions";
import { chapter as typedRegistration } from "./typed-registration";
import { chapter as validationMonad } from "./validation-monad";
import { chapter as wrappingUp } from "./wrapping-up";

export const chapters: Chapter[] = [
  typedRegistration,
  fixedRegistration,
  validationMonad,
  schemaLanguage,
  records,
  taggedUnions,
  primitiveProperties,
  arrays,
  metaSchema,
  nestedTypes,
  wrappingUp,
  indexedSchemaAppendix,
];
