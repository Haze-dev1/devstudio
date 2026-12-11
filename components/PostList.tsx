"use client";

import Link from "next/link";
import { useState } from "react";
import { fmtDate, type Post } from "@/lib/site";

const tags = ["all", "deep-dive", "story", "take"] as const;

export default function PostList({ posts }: { posts: Omit<Post, "beats" | "body">[] }) {
  const [tag, setTag] = useState<string>("all");
  const shown = tag === "all" ? posts : posts.filter((p) => p.tag === tag);
  return (
    <>
      <div className="chips" role="group" aria-label="Filter by tag">
        {tags.map((t) => (
          <button key={t} className="chip" aria-pressed={tag === t} onClick={() => setTag(t)}>{t}</button>
        ))}
      </div>
      <div>
        {shown.map((p) => (
          <Link key={p.slug} href={`/writing/${p.slug}`} className="row post">
            <span className="date mono">{fmtDate(p.date)}</span>
            <span className="title">{p.title}</span>
            <span className="tag mono">{p.tag}</span>
          </Link>
        ))}
        {shown.length === 0 && <p className="mu" style={{ fontSize: 15 }}>Nothing tagged {tag} yet.</p>}
      </div>
    </>
  );
}
