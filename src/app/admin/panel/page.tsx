
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function AdminPanel() {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");

  if (session?.value !== "authenticated") {
    redirect("/admin");
  }

  return (
    <main className="container">
      <header>
        <nav>
          <a className="logo" href="/">AHMET UTKU CAN</a>
          <a href="/">Kitaplığa Dön</a>
        </nav>
      </header>

      <section className="hero">
        <h1>YÖNETİM PANELİ</h1>
        <p>Kitaplığını buradan yönetebilirsin.</p>
      </section>

      <section className="books">
        <div className="book">
          <h2>Kitap Yönetimi</h2>
          <p>Kitaplarını ve içeriklerini düzenle.</p>
        </div>

        <div className="book">
          <h2>Yeni Kitap</h2>
          <p>Kitaplığına yeni eserler ekle.</p>
        </div>

        <div className="book">
          <h2>Genel Ayarlar</h2>
          <p>Kitaplık bilgilerini yönet.</p>
        </div>
      </section>

      <footer>
        © 2026 AHMET UTKU CAN
      </footer>
    </main>
  );
}
