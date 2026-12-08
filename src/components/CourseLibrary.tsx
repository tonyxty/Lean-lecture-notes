import Link from "next/link";

import { books } from "../content/registry";
import { Topbar } from "./Topbar";

export function CourseLibrary() {
  return (
    <div className="book">
      <Topbar brand="Lean course notes" href="/" />

      <main className="content library-content">
        <header className="chapter">
          <h1>Lean course notes</h1>
        </header>

        <section>
          <div className="book-grid">
            {books.map((book) => {
              const { preface } = book;

              return (
                <Link
                  className="book-card"
                  href={`/${book.slug}`}
                  key={book.slug}
                >
                  <strong>{book.title}</strong>
                  {preface.quote ? (
                    <figure className="book-quote">
                      <blockquote lang={preface.quoteLanguage}>
                        {preface.quote}
                      </blockquote>
                      {preface.quoteTranslation ? (
                        <p className="quote-translation" lang="en">
                          {preface.quoteTranslation}
                        </p>
                      ) : null}
                      <figcaption>{preface.quoteSource}</figcaption>
                    </figure>
                  ) : null}
                  <span>Open book</span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
