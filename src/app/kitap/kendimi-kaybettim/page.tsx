import Link from "next/link";
import { chapters, bookDetails } from "@/lib/book";

export default function BookPage() {
  return <main className="container reading-container">
    <header className="site-header"><Link className="logo" href="/">AHMET UTKU CAN</Link><Link className="nav-link" href="/">Kitaplığa dön</Link></header>
    <section className="book-heading"><p className="eyebrow">{bookDetails.author} · DİJİTAL KİTAP</p><h1>{bookDetails.title}</h1><p className="book-subtitle">{bookDetails.subtitle}</p><span className="reading-meta">{chapters.length} BÖLÜM · ÜCRETSİZ OKUMA</span><img className="reading-cover" src="/images/kendimi-kaybettim.jpg" alt="Kendimi Kaybettim kitap kapağı" /></section>
    <nav className="contents" aria-label="İçindekiler"><h2>İçindekiler</h2><ol>{chapters.map((chapter,i)=><li key={chapter.title}><a href={`#bolum-${i+1}`}>{chapter.title}</a></li>)}</ol></nav>
    <article className="manuscript">{chapters.map((chapter,i)=><section className="chapter" id={`bolum-${i+1}`} key={chapter.title}><p className="chapter-number">BÖLÜM {String(i+1).padStart(2,"0")}</p><h2>{chapter.title}</h2>{chapter.paragraphs.map((p,j)=><p key={j}>{p}</p>)}</section>)}</article>
    <div className="book-end"><p>Hikâye burada bitmiyor.</p><Link className="button" href="/">Kitaplığa dön</Link></div><footer>© 2026 AHMET UTKU CAN · Tüm hakları saklıdır.</footer>
  </main>;
}
