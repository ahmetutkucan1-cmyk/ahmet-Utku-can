import Link from "next/link";

const books = [
  {
    title: "KENDİMİ KAYBETTİM",
    subtitle: "Kaybedecek bir şeyim yok derken, kendimi kaybettim.",
    description: "Sevmenin, güvenmenin, aldanmanın ve bütün bunların arasında kendine yabancılaşmanın hikâyesi. Bir başkasını anlamaya çalışırken kendi sesini unutan insanın içinden geçenler…",
    cover: "/images/kendimi-kaybettim.svg",
    href: "/kitap/kendimi-kaybettim",
    label: "İLK ESER · 50 BÖLÜMLÜK EDİSYON"
  },
  {
    title: "KİMSE FARK ETMEDİ",
    subtitle: "Herkes sustuğumu gördü, içimde nelerin koptuğunu kimse duymadı.",
    description: "Çocukluktan aileye, dostluktan kayıplara, hayallerden yeniden başlamaya uzanan; herkesin kendinden bir parça bulabileceği 87 sayfalık bir yolculuk.",
    cover: "/images/kimse-fark-etmedi.svg",
    href: "/kitap/kimse-fark-etmedi",
    label: "İKİNCİ ESER · 87 SAYFA"
  }
];

export default function Home() {
  return <main className="container">
    <header className="site-header"><Link className="logo" href="/">AHMET UTKU CAN</Link><Link className="nav-link" href="/admin">Yönetici</Link></header>
    <section className="home-hero">
      <p className="eyebrow">BAĞIMSIZ BİR DİJİTAL KİTAPLIK</p>
      <h1>Bazı hikâyeler<br/><em>insanın içinde</em> başlar.</h1>
      <p className="hero-copy">Kelimelerin sustuğu yerde başlayan hikâyeler, burada okurla buluşuyor.</p>
      <a className="button" href="#kitaplar">Kitaplığı keşfet ↓</a><div className="hero-mark">AUC / 01</div>
    </section>
    <section id="kitaplar" className="library-section">
      <div className="section-heading"><div><p className="eyebrow">KÜTÜPHANE</p><h2>Kitaplığım</h2></div><p className="muted">İki kitap da herkes için ücretsiz.</p></div>
      <div className="book-list">{books.map((book) => <article className="book-feature" key={book.href}>
        <img className="home-cover" src={book.cover} alt={book.title + " kitap kapağı"}/>
        <div className="book-info"><p className="eyebrow">{book.label}</p><h3>{book.title}</h3><p className="book-subtitle">“{book.subtitle}”</p><p className="muted">{book.description}</p><Link className="button" href={book.href}>Ücretsiz okumaya başla →</Link></div>
      </article>)}</div>
    </section>
    <section className="quote-section"><p>“İnsan bazen birini kaybettiği için değil, o kişiyi kaybetmemek uğruna kendinden vazgeçtiği için eksilir.”</p><span>— AHMET UTKU CAN</span></section>
    <footer>© 2026 AHMET UTKU CAN · Tüm hakları saklıdır.</footer>
  </main>;
}