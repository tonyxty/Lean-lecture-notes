import { inductiveTypesBook } from "./inductive-types/book";
import { leanElaborationPipelineBook } from "./lean-elaboration-pipeline/book";
import { specificationOrientedProgrammingBook } from "./specification-oriented-programming/book";
import type { Book, Chapter } from "./types";

export const books: Book[] = [
  leanElaborationPipelineBook,
  specificationOrientedProgrammingBook,
  inductiveTypesBook,
];

/** The preface followed by the book's chapters, in reading order. */
export function readingOrder(book: Book): Chapter[] {
  return [book.preface, ...book.chapters];
}

/** A page's canonical URL; the preface is the book's landing page. */
export function chapterHref(book: Book, chapter: Chapter): string {
  return chapter === book.preface
    ? `/${book.slug}`
    : `/${book.slug}/${chapter.slug}`;
}

export function findBook(slug: string): Book | undefined {
  return books.find((book) => book.slug === slug);
}
