import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Samuel Demetrio — WordPress Developer & Front-End Developer",
  description:
    "Samuel Ruther Ford T. Demetrio — BS Information Technology graduate of the University of Science and Technology of Southern Philippines (USTP), and Associate WordPress Developer (professional role after OJT, up to present). I build and update WordPress websites, and modern front-end pages with Next.js, Tailwind CSS, GSAP and Three.js.",
  keywords: [
    "Samuel Demetrio",
    "WordPress Developer",
    "Web Developer",
    "Front-End Developer",
    "Next.js",
    "USTP",
    "University of Science and Technology of Southern Philippines",
    "Philippines",
  ],
  openGraph: {
    title: "Samuel Demetrio — WordPress Developer",
    description:
      "WordPress website builds and ongoing updates by a USTP BS Information Technology graduate — professional Associate WordPress Developer since completing OJT. BSIT, Class of 2026.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="font-sans bg-paper text-ink min-h-screen">{children}</body>
    </html>
  );
}
