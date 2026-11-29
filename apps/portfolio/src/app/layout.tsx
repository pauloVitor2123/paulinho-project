import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { RootProviders } from "@/providers/root-providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Paulo Vitor — Tech Lead & Business-Focused Developer",
  description:
    "Tech Lead with 7+ years shipping products. Built an education app used by 100K+ students. Based in Rio de Janeiro, available for remote work.",
  openGraph: {
    title: "Paulo Vitor — Tech Lead & Business-Focused Developer",
    description:
      "Tech Lead with 7+ years shipping products. Built an education app used by 100K+ students. Based in Rio de Janeiro, available for remote work.",
    type: "website",
  },
  keywords: [
    "Paulo Vitor",
    "Full-Stack Developer",
    "Tech Lead",
    "React",
    "Next.js",
    "Flutter",
    "Node.js",
    "TypeScript",
    "Rio de Janeiro",
    "Remote",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground">
        <RootProviders>{children}</RootProviders>
      </body>
    </html>
  );
}
