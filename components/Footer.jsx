import Image from "next/image";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <p>One more sweet thing?</p>
        <a href="#selection">See what’s on the counter <span>↗</span></a>
      </div>
      <div className="footer-brand">
        <Image src="/logo.png" alt="Pasticeri Tori" width={1400} height={750} />
      </div>
      <div className="footer-bottom">
        <p>Berat, Albania</p>
        <p>Handmade with care since 1998</p>
        <p>© {new Date().getFullYear()} Tori</p>
      </div>
    </footer>
  );
}
