import Link from "next/link";
import { secondBookDetails, secondBookPages } from "@/lib/second-book";

export const metadata = {
  title: "KİMSE FARK ETMEDİ | AHMET UTKU CAN",
  description: secondBookDetails.subtitle,
  openGraph: { title: "KİMSE FARK ETMEDİ", description: secondBookDetails.subtitle, images: ["/images/kimse-fark-etmedi.svg"] }
};

export default function SecondBookPage() {
  return <main className="container reading-container second-book">
    <header className="site-header"><Link className="logo" href="/">AHMET UTKU CAN</Link><Link className="nav-link" href="/">Kitaplığa dön</Link></header>
    <section className="book-heading"><p className="eyebrow">{secondBookDetails.author} · DİJİTAL KİTAP</p><h1>{secondBookDetails.title}</h1><p className="book-subtitle">{secondBookDetails.subtitle}</p><span className="reading-meta">80 SAYFA · ÜCRETSİZ OKUMA</span><img className="reading-cover" src="/images/kimse-fark-etmedi.svg" alt="Kimse Fark Etmedi kitap kapağı"/></section>
    <nav className="contents" aria-label="İçindekiler"><h2>İçindekiler</h2><ol>{secondBookPages.map((p,i)=><li key={p.title}><a href={`#sayfa-${i+1}`}>{p.title}</a></li>)}</ol></nav>
    <article className="manuscript">{secondBookPages.map((p,i)=><section className="chapter second-book-page" id={`sayfa-${i+1}`} key={p.title}><p className="chapter-number">SAYFA {String(i+1).padStart(2,"0")} / 80</p><h2>{p.title}</h2><p>{p.body}</p><p className="underlined-quote"><u>{p.quote}</u></p></section>)}</article>
    <div className="book-end"><p>Belki de artık birbirimizi fark etme zamanıdır.</p><Link className="button" href="/">Kitaplığa dön</Link></div><footer>© 2026 AHMET UTKU CAN · Tüm hakları saklıdır.</footer>
  </main>;
}