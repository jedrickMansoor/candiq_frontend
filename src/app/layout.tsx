import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist_Mono, Plus_Jakarta_Sans, Teko } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { SocketProvider } from "@/contexts/SocketContext";
import NotificationListener from "@/hooks/socketEvents/notification-listener";
import ChatListener from "@/hooks/socketEvents/chat-listener";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const teko = Teko({
  variable: "--font-teko",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Candiq",
    template: "%s | Candiq",
  },
  description: "Candiq recruitment and interview management platform",
  icons: {
    icon: "/logo/l-p.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${geistMono.variable} ${teko.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          <Suspense fallback={null}>
            <SocketProvider>
              <NotificationListener />
              <ChatListener />
              {children}
            </SocketProvider>
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}
