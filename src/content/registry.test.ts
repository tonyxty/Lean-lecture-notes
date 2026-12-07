import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { books, readingOrder } from "./registry";

const leanRoot = path.resolve(__dirname, "../lean");

describe("book registry", () => {
  it("uses unique book slugs", () => {
    const slugs = books.map((book) => book.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  for (const book of books) {
    describe(book.slug, () => {
      const pages = readingOrder(book);

      it("uses unique chapter slugs", () => {
        const slugs = pages.map((chapter) => chapter.slug);
        expect(new Set(slugs).size).toBe(slugs.length);
      });

      for (const chapter of pages) {
        if (chapter.sourceModule === undefined) continue;
        it(`${chapter.slug} links to an existing Lean module`, () => {
          const file = path.join(
            leanRoot,
            `${chapter.sourceModule?.replaceAll(".", "/")}.lean`,
          );
          expect(fs.existsSync(file), file).toBe(true);
        });
      }
    });
  }
});
