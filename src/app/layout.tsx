import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { BakeryChat } from "@/components/bakery-chat";
import { ChatPanelProvider } from "@/components/chat-provider";
import { BAKERY_NAME } from "@/lib/site";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: `${BAKERY_NAME} · Hannover`,
  description:
    "Frische Brötchen, handwerkliches Brot und Gebäck in Hannover – täglich aus dem Ofen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${display.variable} ${sans.variable} h-full`}>
      <body className="min-h-full font-sans text-stone-800 antialiased">
        <ChatPanelProvider>
          <div className="flex min-h-full flex-col">{children}</div>
          <BakeryChat />
        </ChatPanelProvider>
        <Analytics />
      </body>
    </html>
  );
}
