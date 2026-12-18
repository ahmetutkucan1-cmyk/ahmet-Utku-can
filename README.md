# AHMET UTKU CAN — Dijital Kitaplık

Next.js 14 ile hazırlanmış, ücretsiz okuma sunan kişisel dijital kitaplık.

## Yerel geliştirme

```bash
npm install
npm run dev
```

## Vercel ortam değişkenleri

Vercel Project Settings → Environment Variables bölümünde şu iki değişkeni tanımlayın:

- `ADMIN_PASSWORD`: Yönetici paneli için güçlü ve benzersiz parola.
- `SESSION_SECRET`: En az 32 karakterlik rastgele gizli anahtar.

Gizli anahtar üretmek için kendi bilgisayarınızda:

```bash
openssl rand -base64 48
```

Üretilen değeri `SESSION_SECRET` olarak Vercel'e ekleyin. Gerçek parolaları veya gizli anahtarları GitHub'a commit etmeyin ve sohbetlerde paylaşmayın.

Değişkenleri ekledikten sonra Vercel'de yeni deployment başlatın. Yönetici girişi `/admin`, panel `/admin/panel` adresindedir.

## Kitap içeriği ve kapak

- Kitap metni: `src/lib/book.ts`
- Kapak görseli: `public/images/kendimi-kaybettim.svg`
- Okuma sayfası: `src/app/kitap/kendimi-kaybettim/page.tsx`

Kitap ziyaretçilere ücretsizdir. Yönetici oturumu 8 saat geçerli, imzalı ve HTTP-only çerez kullanır.

## Not

Yönetim paneli şu an temel durum/bağlantı panelidir. Kitap metninin düzenlenmesi GitHub'daki `src/lib/book.ts` dosyasından yapılır; panelde henüz çevrimiçi metin editörü veya veritabanı bulunmaz.
