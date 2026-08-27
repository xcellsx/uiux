import type { Metadata } from "next"
import { Figtree, IBM_Plex_Mono, Syne } from "next/font/google"
import { SiteFooter, SiteHeader } from "@/components/site-chrome"
import { site } from "@/lib/content"
import "./globals.css"

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
})

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
})

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-plex-mono",
})

export const metadata: Metadata = {
  title: site.title,
  description: site.lede,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${syne.variable} ${figtree.variable} ${plexMono.variable} font-sans antialiased`}
      >
        <div className="atmosphere flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  )
}
