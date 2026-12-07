import { ChapterPage } from "../../../components/ChapterPage";
import { books } from "../../../content/registry";

export const dynamicParams = false;

export function generateStaticParams() {
  return books.flatMap((book) =>
    book.chapters.map((chapter) => ({
      book: book.slug,
      chapter: chapter.slug,
    })),
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ book: string; chapter: string }>;
}) {
  // The preface is served only at /[book]/ (see chapterHref).
  const { book, chapter } = await params;
  return <ChapterPage bookSlug={book} chapterSlug={chapter} />;
}
