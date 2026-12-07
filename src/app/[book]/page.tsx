import { notFound } from "next/navigation";
import { ChapterPage } from "../../components/ChapterPage";
import { books, findBook } from "../../content/registry";

export const dynamicParams = false;

export function generateStaticParams() {
  return books.map((book) => ({ book: book.slug }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ book: string }>;
}) {
  const { book } = await params;
  const preface = findBook(book)?.preface;
  if (!preface) notFound();

  return <ChapterPage bookSlug={book} chapterSlug={preface.slug} />;
}
