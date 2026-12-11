import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DocPage from "@/components/DocPage";
import { pages } from "@/lib/site";

const mine = pages.filter((p) => p.kind === "projects");

export const dynamicParams = false;
export function generateStaticParams() {
  return mine.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = mine.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.lede } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = mine.find((x) => x.slug === slug);
  if (!p) notFound();
  return <DocPage p={p} />;
}
