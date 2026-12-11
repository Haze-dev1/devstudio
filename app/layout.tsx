import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import { site } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap", variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: `${site.name}. ${site.role} ${site.sub}`,
  authors: [{ name: site.name, url: site.url }],
  openGraph: { title: site.name, description: site.role, type: "website", locale: "en_US", url: site.url },
};

// Applies saved theme and reading depth before paint, so there is no flash.
const boot = `try{var d=document.documentElement;d.dataset.theme=localStorage.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');d.dataset.depth=localStorage.depth||'skim'}catch(e){}`;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "Forward Deployed Engineer Intern",
  worksFor: { "@type": "Organization", name: "eigi.ai", url: "https://eigi.ai" },
  sameAs: [site.github, site.linkedin, site.x],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>{children}<Analytics /></body>
    </html>
  );
}
