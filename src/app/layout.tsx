import "./globals.css";

export const metadata = {
  title: "AHMET UTKU CAN | Ücretsiz Dijital Kitaplık",
  description: "KENDİMİ KAYBETTİM ve KİMSE FARK ETMEDİ. AHMET UTKU CAN'ın herkesin ücretsiz okuyabileceği dijital kitapları.",
  openGraph: {
    title: "AHMET UTKU CAN | Dijital Kitaplık",
    description: "Herkesin kendinden bir parça bulabileceği ücretsiz dijital kitaplar.",
    type: "website",
    images: ["/images/kimse-fark-etmedi.svg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="tr"><body>{children}</body></html>;
}