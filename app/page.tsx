import Link from "next/link";
import Controls from "@/components/Controls";
import TerritoryMap from "@/components/TerritoryMap";
import ContribGraph from "@/components/ContribGraph";
import Contact from "@/components/Contact";
import { archive, awards, community, fmtDate, handbook, now, postsByDate, roles, site, work } from "@/lib/site";

export default function Home() {
  return (
    <div className="wrap">
      <nav className="nav" aria-label="Main">
        <a href="#top" className="mono" style={{ fontSize: 14, fontWeight: 700, textDecoration: "none" }}>{site.domain}</a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <Link href="/writing">Writing</Link>
          <Link href="/about">About</Link>
          <a href="#now">Now</a>
          <a className="ul" href={site.resume}>Resume</a>
          <Controls />
        </div>
      </nav>

      <main>
        <header id="top" className="hero">
          <div className="hero-text">
            <h1>Devansh<br />Palsapure</h1>
            <div>
              <p className="role">{site.role}</p>
              <p className="sub">{site.sub}</p>
            </div>
            <div className="btns">
              <a className="btn pri" href={site.resume}>Resume (PDF)</a>
              <a className="btn" href={`mailto:${site.email}`}>Email</a>
              <a className="btn" href={site.github}>GitHub</a>
            </div>
          </div>
          <TerritoryMap />
        </header>

        <section id="now" className="sec">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span className="dot" aria-hidden="true" />
            <h2>Now</h2>
            <span className="mono mu" style={{ fontSize: 13 }}>{site.nowMonth}</span>
          </div>
          <div className="cards">
            {now.map((n) => (
              <div key={n.title} className="card">
                <span className="t">{n.title}</span>
                <p className="d">{n.text}</p>
                <span className="l mono"><a href={n.link.href}>{n.link.label}</a></span>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="sec">
          <h2>Selected work</h2>
          <div>
            {work.map((w) => (
              <article key={w.slug} className="work">
                <div className="work-head">
                  <span className="mono mu" style={{ fontSize: 12 }}>{w.ctx}</span>
                  <h3>{w.title}</h3>
                </div>
                <div className="work-body">
                  <p className="one">{w.one}</p>
                  <p className="deep">{w.deep}</p>
                  <div className="work-foot">
                    <span className="mono mu" style={{ fontSize: 12 }}>{w.stack}</span>
                    <Link href={`/work/${w.slug}`} style={{ fontSize: 15, fontWeight: 500 }}>Case study →</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="sec">
          <h2>Experience</h2>
          <ContribGraph />
          <div>
            {roles.map((r) => (
              <div key={r.org} className="row xrow">
                <span className="c-when mono">{r.when}</span>
                <div className="x-main">
                  <span className="c-role">{r.role}</span>
                  <span className="c-org">{r.org}</span>
                </div>
                <span className="c-story mono">{r.story && <Link href={`/writing/${r.story}`}>the story →</Link>}</span>
                <p className="impact deep">{r.impact}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="awards" className="sec">
          <h2>Awards</h2>
          <div>
            {awards.map(([event, project, result]) => (
              <div key={event} className="row">
                <span className="c-event">{event}</span>
                <span className="c-proj">{project}</span>
                <span className="c-res mono">{result}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="writing" className="sec">
          <div className="sec-head"><h2>Writing</h2><Link href="/writing" style={{ fontSize: 15 }}>All posts →</Link></div>
          <div>
            {postsByDate.slice(0, 5).map((p) => (
              <Link key={p.slug} href={`/writing/${p.slug}`} className="row post">
                <span className="date mono">{fmtDate(p.date)}</span>
                <span className="title">{p.title}</span>
                <span className="tag mono">{p.tag}</span>
              </Link>
            ))}
            <a href={handbook.href} className="row post">
              <span className="date mono">Resource</span>
              <span className="title">{handbook.title}</span>
              <span className="tag mono">security, infra, ops</span>
            </a>
          </div>
        </section>

        <section id="projects" className="sec">
          <h2>Other projects</h2>
          <div className="scroll">
            <div className="table">
              <div className="row head"><span className="c-name">Project</span><span className="c-what">What</span><span className="c-stack">Stack</span><span className="c-ctx">Context</span></div>
              {archive.map((a) => (
                <div key={a.name} className="row">
                  <span className="c-name"><a href={a.url}>{a.name}</a></span>
                  <span className="c-what">{a.what}</span>
                  <span className="c-stack mono">{a.stack}</span>
                  <span className="c-ctx mono">{a.ctx}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="community" className="sec">
          <h2>Community</h2>
          <div className="comm">
            {community.map(([role, org, detail]) => (
              <div key={org}><span className="mu" style={{ fontSize: 14 }}>{role}</span><span style={{ fontSize: 16 }}>{org}, {detail}</span></div>
            ))}
          </div>
        </section>
      </main>

      <Contact />
    </div>
  );
}
