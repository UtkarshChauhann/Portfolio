import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { profile } from "@/data/profile";
import { productionOrigin } from "@/lib/site";
import "./globals.css";
import "./portfolio.css";
import "./mobile.css";

const origin = productionOrigin();
const title = `${profile.name} | Full-Stack Developer`;
const description = "Explore Utkarsh Chauhan’s full-stack projects, backend API work, and frontend internship experience. B.Tech CSE (Data Science), PSIT Kanpur, class of 2027.";

export const metadata: Metadata = {
  title, description, authors: [{ name: profile.name }],
  metadataBase: origin ?? new URL(process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : `http://localhost:${process.env.PORT ?? 3000}`),
  ...(origin && { alternates: { canonical: "/" } }),
  openGraph: { title, description, type: "website", ...(origin && { url: origin }) },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: Boolean(origin), follow: Boolean(origin) }
};
export const viewport: Viewport = { themeColor: "#09090f", colorScheme: "dark", viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth" className={`${GeistSans.variable} ${GeistMono.variable}`}>
    <body>
      {children}
      {origin && process.env.VERCEL_ENV === "production" && <Analytics />}
    </body>
  </html>;
}
