import type { Metadata } from "next";
import { Epilogue, Newsreader, Space_Grotesk, Vazirmatn } from "next/font/google";
import { CustomCursor } from "@/components/custom-cursor";
import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const epilogue = Epilogue({
  variable: "--font-epilogue",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
  // Only the article reader's blockquotes and the editor's "serif" swatch use
  // this face. Eagerly preloading it made every page — including the landing
  // page, which never renders it — download ~46 KB it cannot use.
  preload: false,
});

// Space Grotesk only draws the small Latin labels (browser-chrome hosts, the
// LIVE mark, social handles). It is not a body face, so preloading it put a
// 22 KB download in front of the two faces that paint the page; it now joins
// the request once text actually asks for it.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "وب دیزاین فیل | طراحی و توسعه وب دست‌ساز و پایدار",
  description:
    "طراحی وب سریع، سئوپسند و قیمت منصفانه برای کسب‌وکارهای کوچک؛ مستقیم با خودم کار می‌کنید، بدون واسطه و بدون هزینهٔ پنهان. قیمت و زمان تحویل را آنلاین ببینید و ایده را در یک جلسهٔ ۳۰ دقیقه‌ای رایگان با هم بسنجیم.",
  keywords: [
    "طراحی وب",
    "توسعه فرانت‌اند",
    "ریسوگراف",
    "Next.js",
    "پورتفولیو",
  ],
  // Verification tag for the e-Namad (اینماد) trust seal.
  other: { enamad: "44456424" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`${vazirmatn.variable} ${epilogue.variable} ${newsreader.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper font-sans text-indigo-ink">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
