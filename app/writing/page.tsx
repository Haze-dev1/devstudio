import type { Metadata } from "next";
import Crumbs from "@/components/Crumbs";
import PostList from "@/components/PostList";
import { handbook, postsByDate } from "@/lib/site";

export const metadata: Metadata = { title: "Writing", description: "Build logs, deep dives and stories from work." };

export default function Writing() {
  return (
    <div className="wrap narrow">
      <Crumbs trail={[["writing"]]} />
      <main style={{ paddingBottom: 80 }}>
        <header className="doc-head" style={{ paddingBottom: 24 }}>
          <h1>Writing</h1>
          <p className="mu" style={{ margin: 0, fontSize: 18 }}>Build logs, deep dives and stories from work.</p>
        </header>
        <section className="sec">
          <PostList posts={postsByDate.map(({ beats: _, body: __, ...p }) => p)} />
        </section>
        <section className="sec">
          <h2>Resources</h2>
          <a href={handbook.href} className="card resource">
            <span className="t">{handbook.title}</span>
            <p className="d">{handbook.text}</p>
            <span className="mono mu" style={{ fontSize: 12 }}>security-book-alpha.vercel.app</span>
          </a>
        </section>
      </main>
    </div>
  );
}
