import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "APD Girls Boutique — It's a Baby",
  description: "Handpicked kids' boutique clothing for your little princess. Frocks, party wear, ethnic sets and more.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.className} antialiased`} style={{ background: "#fff5f7", color: "#1a0010" }}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
