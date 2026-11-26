import localFont from "next/font/local";
import "./globals.css";

const nian = localFont({
  src: [
    { path: "./fonts/nian-regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/nian-bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/nian-black.ttf", weight: "900", style: "normal" },
  ],
  display: "swap",
  fallback: ["Tahoma", "sans-serif"],
  adjustFontFallback: false,
});

export const metadata = {
  title: "قصه‌ی من در شهر | دعوت‌نامه‌ی رعد",
  description:
    "دعوت‌نامه و اعلام حضور در رویداد «قصه‌ی من در شهر» مجتمع آموزشی نیکوکاری رعد.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className={nian.className}>{children}</body>
    </html>
  );
}
