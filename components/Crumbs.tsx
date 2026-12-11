import Link from "next/link";
import { Fragment } from "react";
import { site } from "@/lib/site";

// Breadcrumb used as the only nav on inner pages, as in the design.
export default function Crumbs({ trail }: { trail: [string, string?][] }) {
  const all: [string, string?][] = [[site.domain, "/"], ...trail];
  return (
    <nav className="crumbs mono" aria-label="Breadcrumb">
      {all.map(([label, href], i) => (
        <Fragment key={label}>
          {i > 0 && <span aria-hidden="true">/</span>}
          {href ? <Link href={href}>{label}</Link> : <span className="here" aria-current="page">{label}</span>}
        </Fragment>
      ))}
    </nav>
  );
}
