import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "OrçaZap: orçamentos para autônomos", template: "%s | OrçaZap" },
  description:
    "Site oficial do OrçaZap, aplicativo Android para autônomos e prestadores de serviços criarem orçamentos em PDF.",
  applicationName: "OrçaZap",
  openGraph: { type: "website", locale: "pt_BR", siteName: "OrçaZap" },
};

export const viewport: Viewport = { themeColor: "#173b57" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body>
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
