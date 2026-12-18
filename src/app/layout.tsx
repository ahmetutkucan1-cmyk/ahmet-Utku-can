import "./globals.css";

export const metadata = {
  title: "KENDİMİ KAYBETTİM | AHMET UTKU CAN",
  description: "Kaybedecek bir şeyim yok derken, kendimi kaybettim. Ücretsiz dijital kitap.",
  openGraph: {
    title: "KENDİMİ KAYBETTİM | AHMET UTKU CAN",
    description: "Bir iç hesaplaşma. Ücretsiz oku.",
    type: "book",
    images: ["/images/kendimi-kaybettim.svg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="tr"><body>{children}</body></html>;
}
