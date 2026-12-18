import type { Metadata } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"
import "./globals.css"

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-display" })
const body = Inter({ subsets: ["latin"], variable: "--f-body" })

export const metadata: Metadata = {
  title: "Vera Vale Semijoias | Prata 925 · Moissanite",
  description: "Semijoias em prata 925, moissanite e pedras naturais. Loja on-line com envio para todo o Brasil.",
  openGraph: { title: "Vera Vale Semijoias", description: "Prata 925, moissanite e pedras naturais.", locale: "pt_BR" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  )
}
