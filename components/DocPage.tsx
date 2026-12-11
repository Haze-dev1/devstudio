import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import Crumbs from "@/components/Crumbs";
import type { Page } from "@/lib/site";

// Shared layout for case studies (/work) and technical write-ups (/projects).
export default function DocPage({ p }: { p: Page }) {
  return (
    <div className="wrap narrow">
      <Crumbs trail={[[p.kind, p.kind === "work" ? "/#work" : "/#projects"], [p.slug]]} />
      <main>
        <header className="doc-head">
          <span className="kicker">{p.kicker}</span>
          <h1>{p.title}</h1>
          <p className="lede">{p.lede}</p>
          <div className="meta mono">
            {p.meta.map(([k, v]) => <div key={k}><span className="k">{k}</span><span>{v}</span></div>)}
          </div>
        </header>

        {p.image && <Image className="shot" src={p.image.src} alt={p.image.alt} width={p.image.w} height={p.image.h} sizes="(max-width: 960px) 100vw, 896px" priority />}

        {p.summary && (
          <section className="sec" style={{ marginTop: p.image ? 48 : 0 }}>
            <h2>Summary</h2>
            <div className="sum">
              {p.summary.map(([k, v]) => <div key={k} className="card"><span className="k">{k}</span><p>{v}</p></div>)}
            </div>
          </section>
        )}

        {p.intro && (
          <section className="sec">
            <h2>{p.intro.title}</h2>
            <p className="p">{p.intro.text}</p>
          </section>
        )}

        <section className="sec">
          <h2>{p.flow.title}</h2>
          <div className="scroll">
            <div className="flow">
              {p.flow.lanes.map((lane, i) => (
                <div key={i} className="flow-row">
                  {lane.map(([k, v, ink], j) => (
                    <Fragment key={k + j}>
                      {j > 0 && <span className="arr" aria-hidden="true">→</span>}
                      <div className={ink ? "box ink" : "box"}><span className="k">{k}</span><b>{v}</b></div>
                    </Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>
          {p.flow.note && <span className="mono mu" style={{ fontSize: 12 }}>{p.flow.note}</span>}
        </section>

        {p.rows.map((r) => (
          <section key={r.title} className="sec">
            <h2>{r.title}</h2>
            <div>
              {r.items.map(([k, v], i) => (
                <div key={i} className="row doc-row"><span className="key">{k}</span><p className="p">{v}</p></div>
              ))}
            </div>
          </section>
        ))}

        {p.outro && (
          <section className="sec">
            <h2>{p.outro.title}</h2>
            {p.outro.paras.map((t, i) => <p key={i} className="p">{t}</p>)}
            {p.outro.todo && (
              <ul className="todo mono" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {p.outro.todo.map((t) => <li key={t}>[ ] {t}</li>)}
              </ul>
            )}
          </section>
        )}
      </main>
      <footer className="pager">
        <Link href={p.prev[1]}>{p.prev[0]}</Link>
        <Link href={p.next[1]}>{p.next[0]}</Link>
      </footer>
    </div>
  );
}
