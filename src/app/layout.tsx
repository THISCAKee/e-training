// src/app/layout.tsx

import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Footer from "@/components/Footer";
import AuthProvider from "@/components/AuthProvider";

const mornamchi = localFont({
  src: [
    {
      path: "./fonts/Mornamchi-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/Mornamchi-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Mornamchi-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-mornamchi",
});

export const metadata: Metadata = {
  title: "MSU SMARTLEARNING",
  description: "เรียนรู้และพัฒนาทักษะยุคใหม่",
  icons: {
    icon: "/logo_etraining.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={mornamchi.variable}>
      <body className={`${mornamchi.className} flex flex-col min-h-screen`}>
        <AuthProvider>
          <main className="grow">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
