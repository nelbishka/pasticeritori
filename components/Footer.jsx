import Image from "next/image";
import { FAQ, INTRO } from "@/lib/seo";
import { ADDRESS, MAPS_URL, SINCE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-guide">
        <div>
          <h2>Your sweet stop<br /><em>in Berat.</em></h2>
          <p>{INTRO}</p>
        </div>
        <div className="footer-faq">
          {FAQ.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0}>
              <summary><h3>{f.q}</h3></summary>
              <p>{f.a}{f.link && <> <a href={f.link.href} target="_blank" rel="noreferrer">{f.link.label}</a></>}</p>
            </details>
          ))}
        </div>
      </div>
      <div className="footer-top">
        <p>One more sweet thing?</p>
        <a href="#embelsira">See what’s on the counter <span>↗</span></a>
      </div>
      <div className="footer-visit">
        <address>{ADDRESS.join(", ")}</address>
        <a href={MAPS_URL} target="_blank" rel="noreferrer">Get directions <span>↗</span></a>
      </div>
      <div className="footer-brand">
        <Image src="/logo.webp" alt="Pasticeri Tori" width={1400} height={750} />
      </div>
      <div className="footer-bottom">
        <p>Berat, Albania</p>
        <p>Handmade with care since {SINCE}</p>
        <p>© {new Date().getFullYear()} Tori</p>
      </div>
    </footer>
  );
}
