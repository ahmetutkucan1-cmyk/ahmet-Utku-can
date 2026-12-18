
const book = {
  title: "KENDİMİ KAYBETTİM",
  subtitle: "Kaybedecek bir şeyim yok derken, kendimi kaybettim.",
  author: "AHMET UTKU CAN",
  chapters: [
    {
      title: "BAŞLANGIÇ",
      content: `Bazı hikâyeler bir insanı tanımakla başlar.
Bazıları ise insanın kendisini kaybetmesiyle...

Bu kitap; susulanların, yarım kalanların ve insanın kendi içinde verdiği mücadelelerin hikâyesidir.

Bazen insan herkesi anlamaya çalışırken kendisini unutuyor.`
    }
  ]
};

export default function BookPage() {
  return (
    <main className="container">
      <header>
        <nav>
          <a className="logo" href="/">AHMET UTKU CAN</a>
          <a href="/">Kitaplığa Dön</a>
        </nav>
      </header>

      <section className="hero">
        <h1>{book.title}</h1>
        <p>{book.subtitle}</p>
        <small>{book.author}</small>
      </section>

      <article>
        {book.chapters.map((chapter, index) => (
          <section className="book" key={index}>
            <h2>{chapter.title}</h2>
            <p style={{ whiteSpace: "pre-line", lineHeight: 2 }}>
              {chapter.content}
            </p>
          </section>
        ))}
      </article>

      <footer>
        © 2026 AHMET UTKU CAN
        <br />
        Tüm hakları saklıdır.
      </footer>
    </main>
  );
}
