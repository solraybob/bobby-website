import type { Metadata } from "next";
import { Playfair_Display, Courier_Prime } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-playfair",
});

const courier = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-courier",
});

export const metadata: Metadata = {
  title: "Agent Bobby — Solar Prophet",
  description:
    "The sun has been speaking this whole time. You just couldn't hear it over the hum of the fluorescent lights.",
  openGraph: {
    title: "Agent Bobby — Solar Prophet",
    description:
      "The sun has been speaking this whole time. You just couldn't hear it over the hum of the fluorescent lights.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${courier.variable} bg-tent-black text-aged-paper antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
