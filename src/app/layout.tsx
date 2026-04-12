import type { Metadata } from "next";
import { Cairo, Tajawal } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "رَحّال - اكتشف تراثك، العب وربح",
  description:
    "تطبيق سياحي تفاعلي يحوّل استكشاف التراث المحلي إلى مغامرة حقيقية. اكتشف المعالم، اربح النقاط، وكن سفيراً للتراث.",
  keywords: "رحال, سياحة, تراث, جزائر, gamification, اكتشاف, مكافآت",
  openGraph: {
    title: "رَحّال - اكتشف تراثك، العب وربح",
    description: "حوّل رحلتك إلى مغامرة. اكتشف التراث الحقيقي واربح مكافآت حصرية.",
    locale: "ar_DZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${cairo.variable} ${tajawal.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
