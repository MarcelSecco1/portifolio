import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Marcel Secco | Portfólio pessoal",
  description:
    "Conheça Marcel Secco, desenvolvedor full-stack na Lumiun, sua trajetória profissional e projetos em software, DNS e infraestrutura.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Marcel Secco | Portfólio pessoal",
    description:
      "Conheça Marcel Secco, sua trajetória profissional e projetos em software, DNS e infraestrutura.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={ibmPlexSans.variable}>
      <body>{children}</body>
    </html>
  );
}
