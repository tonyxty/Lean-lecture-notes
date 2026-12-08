import type { ReactNode } from "react";

export type Chapter = {
  slug: string;
  title: string;
  quote?: string;
  quoteLanguage?: string;
  quoteTranslation?: string;
  quoteSource?: string;
  sourceModule?: string;
  body: ReactNode;
};

export type Book = {
  slug: string;
  title: string;
  preface: Chapter;
  chapters: Chapter[];
};
