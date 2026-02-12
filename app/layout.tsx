import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-jetbrains",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Ziegler Automation | Enterprise AI Orchestration",
    description: "Enterprise-grade automation using n8n, Claude, and Gemini. We build the neural systems that run your business.",
    keywords: ["AI automation", "n8n", "ChatGPT", "Claude", "Gemini", "enterprise automation", "workflow orchestration"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
            <body className="font-sans">
                {children}
            </body>
        </html>
    );
}
