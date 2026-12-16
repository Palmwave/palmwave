import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { I18nProvider } from "@/lib/i18n";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Palmwave • Jhonanthan Phillips — Connecting People, Business & Experiences",
  description:
    "Jhonanthan Phillips & Palmwave — Full-stack web development, digital strategy, AI & automation, kitesurfing instruction, and Preá hub. From Preá, Ceará to the world.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="bg-white font-sans text-graphite antialiased selection:bg-palm/30 selection:text-deep">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
