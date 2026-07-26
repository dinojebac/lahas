import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({ variable: "--font-sans", subsets: ["latin", "latin-ext"] });
const display = Playfair_Display({ variable: "--font-display", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "La_Has | Tostovi i palačinke u Lazarevcu",
  description: "Sveži tostovi, palačinke i sendviči sa dostavom na adresu. Pozovite 069 639 689.",
  icons: { icon: "/logo.jpg", shortcut: "/logo.jpg" },
  openGraph: {
    title: "La_Has | Sveže, brzo i ukusno.",
    description: "Tostovi, palačinke i sendviči sa dostavom u Lazarevcu.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "La_Has" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="sr"><body className={`${sans.variable} ${display.variable}`}>{children}</body></html>;
}
