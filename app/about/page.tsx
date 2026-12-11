import type { Metadata } from "next";
import Image from "next/image";
import Crumbs from "@/components/Crumbs";
import { awards, bio, community } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: "Devansh Palsapure builds backend, AI and on-chain systems." };

const Row = ({ a, b, c }: { a: string; b: string; c: string }) => (
  <div className="row">
    <span className="c-event" style={{ fontSize: 16 }}>{a}</span>
    <span className="c-proj">{b}</span>
    <span className="c-res mono" style={{ flexBasis: 160 }}>{c}</span>
  </div>
);

export default function About() {
  return (
    <div className="wrap narrow">
      <Crumbs trail={[["about"]]} />
      <main style={{ paddingBottom: 80 }}>
        <header className="about-head">
          <div className="about-text">
            <h1>About</h1>
            <p className="p" style={{ fontSize: 20 }}>I’m Devansh. I build backend, AI and on-chain systems.</p>
            {bio.map((t) => <p key={t} className="p">{t}</p>)}
          </div>
          <Image className="photo" src="/devansh.jpg" alt="Devansh speaking about blockchain at a college event, holding a microphone" width={540} height={675} sizes="280px" priority />
        </header>
        <section className="sec">
          <h2>Awards</h2>
          <div>{awards.map(([a, b, c]) => <Row key={a} a={a} b={b} c={c} />)}</div>
        </section>
        <section className="sec">
          <h2>Community</h2>
          <div>{community.map(([role, org, detail]) => <Row key={org} a={org} b={detail} c={role} />)}</div>
        </section>
      </main>
    </div>
  );
}
