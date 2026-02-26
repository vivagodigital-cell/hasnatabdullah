import type { Metadata } from "next";
import { Inter, Outfit, Anek_Bangla, Tiro_Bangla } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const anekBangla = Anek_Bangla({
  variable: "--font-anek-bangla",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const tiroBangla = Tiro_Bangla({
  variable: "--font-tiro-bangla",
  subsets: ["bengali", "latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Hasnat Abdullah | Member of Parliament",
  description: "The Vanguard of the Second Republic. Member of Parliament for Comilla-4 (Debidwar) and Chief Organizer (Southern Region) for the National Citizen Party.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${outfit.variable} ${anekBangla.variable} ${tiroBangla.variable} ${anekBangla.className} antialiased bg-[#fafafa] text-slate-900`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
