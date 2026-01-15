import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Conecta Saúde - Reduza faltas e aumente a eficiência dos agendamentos",
    template: "%s | Conecta Saúde"
  },
  description: "Confirmação e lembretes automáticos por WhatsApp/SMS, remarcação simples e painel de indicadores para gestão na saúde.",
  keywords: ["agendamento saúde", "redução de faltas", "no-show", "confirmação automática", "whatsapp saúde", "gestão saúde"],
  authors: [{ name: "Conecta Saúde" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://conectasaude.com.br",
    siteName: "Conecta Saúde",
    title: "Conecta Saúde - Reduza faltas e aumente a eficiência dos agendamentos",
    description: "Confirmação e lembretes automáticos por WhatsApp/SMS, remarcação simples e painel de indicadores para gestão na saúde.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/logo.svg', type: 'image/svg+xml' },
      { url: '/logo.ico', sizes: 'any' },
      { url: '/logo-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
