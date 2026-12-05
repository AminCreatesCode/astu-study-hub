import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { PortalOverlayProvider } from "@/components/PortalOverlayProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "AEC MCA Study Portal — Notes, PPTs & PYQs",
  description:
    "Centralised study material portal for MCA Semester 1 students at Assam Engineering College (AEC), Guwahati.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col bg-[#090b10] text-zinc-100 antialiased">
        <MotionProvider>
          <PortalOverlayProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </PortalOverlayProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
