import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "./client-layout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Holsera - Secure Escrow Infrastructure",
  description:
    "Holsera is a secure escrow infrastructure that ensures digital transactions are verified, protected, and completed with certainty.",
  keywords:
    "escrow, digital transactions, payment protection, fraud prevention, secure transactions",
  openGraph: {
    title: "Holsera - Secure Escrow Infrastructure",
    description: "Trust, engineered into every transaction.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Holsera - Secure escrow infrastructure for digital commerce"
        />
      </head>
      <body className={inter.className}>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
