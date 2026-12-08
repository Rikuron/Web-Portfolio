import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import ClientLayout from "./components/ClientLayout";
import { themeInitScript } from "./hooks/usePersistentTheme";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Josh Eugenio — Full-Stack & AI Developer",
  description: "Portfolio of Josh Eugenio, a full-stack developer building AI-powered web apps, machine learning APIs, and interactive web experiences.",
  keywords: ["Josh Eugenio", "Crislane Josh Eugenio", "Full Stack Developer", "Web Developer", "Software Engineer", "AI Developer", "Machine Learning", "React Developer", "Next.js Developer", "TypeScript Developer", "TanStack", "Firebase", "TensorFlow", "Python Developer", "MSU-IIT", "Iligan City"],
  icons: {
    icon: "/josh_lmao.ico"
  },
  openGraph: {
    title: "Josh Eugenio — Full-Stack & AI Developer",
    description: "AI-powered web apps, ML APIs, and interactive web experiences.",
    url: "https://rikuron-web-portfolio.vercel.app",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f2a5c" },
    { media: "(prefers-color-scheme: light)", color: "#f3f0e7" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/dheereshag/coloured-icons@master/app/ci.min.css"
        />
      </head>
      <ThemeProvider>
        <ClientLayout>{children}</ClientLayout>
      </ThemeProvider>
    </html>
  );
}
