import Link from "next/link";
import { notFound } from "next/navigation";

import { chapterHref, findBook, readingOrder } from "../content/registry";
import { BookFrame } from "./BookFrame";

function SourceFile({ sourceModule }: { sourceModule: string }) {
  return (
    <div className="chapter-resources">
      <Link
        className="source-download"
        download
        prefetch={false}
        href={`/lean/${sourceModule.replaceAll(".", "/")}.lean`}
      >
        Download source <code>(.lean)</code>
      </Link>
    </div>
  );
}

export function ChapterPage({
  bookSlug,
  chapterSlug,
}: {
  bookSlug: string;
  chapterSlug: string;
}) {
  const book = findBook(bookSlug);
  if (!book) notFound();

  const pages = readingOrder(book);
  const index = pages.findIndex((chapter) => chapter.slug === chapterSlug);
  if (index < 0) notFound();

  const chapter = pages[index];
  const previous = index > 0 ? pages[index - 1] : undefined;
  const next = index < pages.length - 1 ? pages[index + 1] : undefined;

  return (
    <BookFrame activeSlug={chapter.slug} book={book}>
      <header className="chapter">
        <div className="chapter-heading">
          <h1>{chapter.title}</h1>
        </div>
        {chapter.quote ? (
          <figure className="chapter-quote chapter-page-quote">
            <blockquote lang={chapter.quoteLanguage}>
              {chapter.quote}
            </blockquote>
            {chapter.quoteTranslation ? (
              <p className="quote-translation" lang="en">
                {chapter.quoteTranslation}
              </p>
            ) : null}
            <figcaption>{chapter.quoteSource}</figcaption>
          </figure>
        ) : null}
        {chapter.sourceModule ? (
          <SourceFile sourceModule={chapter.sourceModule} />
        ) : null}
      </header>

      {chapter.body}

      <nav className="chapter-nav" aria-label="Chapter navigation">
        {previous ? (
          <Link href={chapterHref(book, previous)}>
            {`Previous: ${previous.title}`}
          </Link>
        ) : null}
        {next ? (
          <Link className="next" href={chapterHref(book, next)}>
            {`Next: ${next.title}`}
          </Link>
        ) : null}
      </nav>
    </BookFrame>
  );
}
