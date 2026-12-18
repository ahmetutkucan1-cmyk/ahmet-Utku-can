
export default function AdminPage() {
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
        <p>Dijital kitaplık yönetim alanı</p>
      </section>

      <section className="book">
        <h2>Yönetici Girişi</h2>
        <p>Bu alan yalnızca kitaplık sahibine açıktır.</p>

        <form action="/api/admin/login" method="POST">
          <label htmlFor="password">Yönetici şifresi</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Şifrenizi girin"
            required
          />

          <button type="submit">Giriş Yap</button>
        </form>
      </section>

      <footer>
        © 2026 AHMET UTKU CAN
        <br />
        Yönetim Paneli
      </footer>
    </main>
  );
}
