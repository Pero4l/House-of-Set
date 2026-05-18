import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "House of Set | Luxury Real Estate & Properties in Nigeria",
  description: "Discover verified high-end properties, rent premium apartments, book gold shortlets/vacation stays, rent rich farmlands, and buy exclusive lands and houses in Plateau State and across Nigeria. Your trusted property marketplace.",
  keywords: "house of set, real estate plateau state, jos apartments, buy land jos, rent farmland plateau, luxury properties nigeria, shortlet jos",
  authors: [{ name: "House of Set Admin" }],
  icons: {
    icon: "/favicon.ico",
  }
};

export default function RootLayout({
  children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-obsidian-950 text-foreground flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
