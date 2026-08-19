import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "PinoyGlobal — Global Filipino Talent Marketplace & Fair-Rate Job Intelligence",
  description:
    "Discover legitimate international job vacancies, identify verified global employers, know your true global market value, and apply directly to official company career ATS portals without intermediary cuts.",
  keywords: [
    "Filipino remote jobs",
    "Fair pay intelligence",
    "Global job vacancies",
    "Greenhouse remote jobs",
    "Lever ATS jobs",
    "Ashby remote",
    "Philippine software engineer salary",
    "Anti-lowball job platform",
  ],
  openGraph: {
    title: "PinoyGlobal — Global Filipino Talent Marketplace & Fair-Rate Job Intelligence",
    description:
      "Empowering Filipino professionals to compete globally based on skills and market value. Direct ATS applications & verified wage intelligence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${outfit.variable} font-sans min-h-screen flex flex-col bg-[#090d16]`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
