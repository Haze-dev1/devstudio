import { site } from "@/lib/site";

export default function Contact() {
  return (
    <footer id="contact" className="sec" style={{ paddingBottom: 96 }}>
      <h2>Contact</h2>
      <div className="links">
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href={site.github}>GitHub</a>
        <a href={site.linkedin}>LinkedIn</a>
        <a href={site.x}>X</a>
        <a href={site.resume}>Resume</a>
      </div>
    </footer>
  );
}
