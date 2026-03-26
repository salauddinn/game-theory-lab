import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ReactNode } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GameTheoryLab",
  description: "Learn game theory by playing it.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <span className="text-lg font-extrabold text-primary">
            🧪 GameTheoryLab
          </span>
          <div className="flex items-center gap-6">
            <div className="flex gap-5 text-sm text-tertiary">
              <span>Missions</span>
              <span>Lab</span>
              <span>Glossary</span>
            </div>
            <ThemeToggle />
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
