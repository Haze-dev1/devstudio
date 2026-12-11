import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Crumbs from "@/components/Crumbs";
import { fmtDate, posts } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.lesson } : {};
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <div className="wrap read">
      <Crumbs trail={[["writing", "/writing"], [p.slug]]} />
      <main>
        <article className="article">
          <div className="mono mu" style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px", fontSize: 13 }}>
            <span>{fmtDate(p.date)}</span>
            {p.from ? <span>Story from {p.from}</span> : <span>{p.tag}</span>}
          </div>
          <h1>{p.title}</h1>
          <p className="p" style={{ fontSize: 20 }}>{p.lesson}</p>
          {p.body && (
            <div className="prose">
              {p.body.map((b, i) =>
                typeof b === "string" ? <p key={i} className="p">{b}</p>
                : "h" in b ? <h2 key={i}>{b.h}</h2>
                : "list" in b ? <ul key={i}>{b.list.map((li) => <li key={li}>{li}</li>)}</ul>
                : <figure key={i} className="fig">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={b.img} width={b.width} height={b.height} alt={b.alt} />{b.note && <figcaption className="mono mu">{b.note}</figcaption>}</figure>
              )}
            </div>
          )}
          {p.beats.map(([label, text]) => (
            <div key={label} className="beat"><span className="k">{label}</span><p className="p mu">{text}</p></div>
          ))}
          <div style={{ borderTop: "1px solid var(--fg)", paddingTop: 20 }}>
            <Link href="/writing" style={{ fontSize: 15 }}>← All writing</Link>
          </div>
        </article>
      </main>
    </div>
  );
}
