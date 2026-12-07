import Link from "next/link";
import type { ReactNode } from "react";

import { chapterHref } from "../content/registry";
import type { Book } from "../content/types";
import { Topbar } from "./Topbar";

export function BookFrame({
  activeSlug,
  book,
  children,
}: {
  activeSlug?: string;
  book: Book;
  children: ReactNode;
}) {
  return (
    <div className="book">
      <Topbar brand={book.title} href={`/${book.slug}`}>
        <Link href="/">all books</Link>
      </Topbar>

      <div className="layout">
        <aside className="sidebar">
          <details open>
            <summary>
              <span className="sidebar-label">Contents</span>
              <span className="sidebar-toggle-icon" aria-hidden="true">
                ‹
              </span>
            </summary>
            <nav aria-label={`${book.title} table of contents`}>
              <div className="sidebar-preface">
                <Link
                  className={
                    book.preface.slug === activeSlug ? "active" : undefined
                  }
                  href={chapterHref(book, book.preface)}
                >
                  {book.preface.title}
                </Link>
              </div>
              <ol>
                {book.chapters.map((chapter) => (
                  <li key={chapter.slug}>
                    <Link
                      className={
                        chapter.slug === activeSlug ? "active" : undefined
                      }
                      href={chapterHref(book, chapter)}
                    >
                      {chapter.title}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </details>
        </aside>

        <main className="content">{children}</main>
      </div>
    </div>
  );
}
