import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "./context/AppContext";
import { CartProvider } from "./context/CartContext";
import VoiceAssistant from "./components/voice/VoiceAssistant";

export const metadata: Metadata = {
  title: "UberEats Voice AI - Order Food with Your Voice",
  description: "Revolutionary AI-powered voice assistant for seamless food ordering",
  keywords: ["uber eats", "voice assistant", "food delivery", "AI", "voice ordering"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased">
        <AppProvider>
          <CartProvider>
            {children}
            <VoiceAssistant />
          </CartProvider>
        </AppProvider>
      </body>
    </html>
  );
}