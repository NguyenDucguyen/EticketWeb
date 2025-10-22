import type { Metadata } from "next";

import { Footer } from "@nguyen/components/Footer";
import { Header } from "@nguyen/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "eTicketBooking - Event Booking Platform",
  description: "Super booking app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

