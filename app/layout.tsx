import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "EduPulse // Next-Gen Learning Dashboard",
  description: "Track your engineering learning paths with a high-fidelity dashboard built with React Server Components, Tailwind CSS v4, and real-time data.",
  keywords: ["Learning Dashboard", "Supabase", "Next.js", "React Server Components", "Framer Motion", "Tailwind CSS"],
  authors: [{ name: "Next-Gen Dev Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full scroll-smooth`}
    >
      <body className="min-h-screen bg-bg-dark text-text-primary antialiased font-sans relative overflow-x-hidden">
        {/* Subtle high-fidelity SVG fractal noise overlay */}
        <div className="noise-overlay" aria-hidden="true" />

        {/* Ambient background glows */}
        <div 
          className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-primary-indigo/15 ambient-glow pointer-events-none" 
          aria-hidden="true" 
        />
        <div 
          className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-primary-violet/10 ambient-glow pointer-events-none" 
          aria-hidden="true" 
        />
        <div 
          className="absolute top-[30%] right-[15%] w-[400px] h-[400px] rounded-full bg-accent-teal/5 ambient-glow pointer-events-none" 
          aria-hidden="true" 
        />

        {/* Layout wrapper */}
        <div className="relative min-h-screen flex flex-col lg:flex-row z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
