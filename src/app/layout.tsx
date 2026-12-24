import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: "Angkatan 24 | Moch. Zamroni Fahreza",
  description:
    "Direktori mahasiswa Teknik Informatika Universitas Trunojoyo Madura angkatan 2024.",
};

export const viewport: Viewport = { themeColor: "#f2f3f3" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={instrument.variable}>
      <body>{children}</body>
    </html>
  );
}
