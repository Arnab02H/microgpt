import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MicroGPT++ — PyTorch Transformer with RoPE & BPE",
  description: "Academic presentation by Arnab Bera & Jugaad — Chennai Mathematical Institute, Introduction to GenAI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
