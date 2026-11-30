import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-zinc-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio - Théo Lebarbier",
  description: "Cadreur, Monteur et Motion Designer",
};

// Pas de viewportFit "cover" : avec, Chrome Android ajoutait la hauteur de sa barre de gestes
// sous la barre d'onglets (≈ 50 px vides). Sans, le navigateur garde lui-même la page
// au-dessus des barres système, sur Android comme sur iPhone.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#18181b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* ⚡ Pré-connexion au domaine des vidéos (bucket R2 servi via Cloudflare).
            Pas de crossOrigin : les <video> se chargent sans CORS, la connexion préparée doit correspondre. */}
        <link
          rel="preconnect"
          href="https://videos.theolebarbier.fr"
        />
        <link
          rel="dns-prefetch"
          href="https://videos.theolebarbier.fr"
        />
      </head>
      <body className="h-full bg-[#18181b] text-white overflow-x-hidden">
        {children}
        <Analytics />
      </body>
    </html>
  );
}