import type { Metadata } from "next";
import { League_Gothic, Hanken_Grotesk } from "next/font/google";
import { Shell } from "@/components/Shell";
import "./globals.css";

const leagueGothic = League_Gothic({
  variable: "--font-heading",
  subsets: ["latin"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Scrick CRM",
  description: "CRM para Scrick",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${leagueGothic.variable} ${hanken.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
