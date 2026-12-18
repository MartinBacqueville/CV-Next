import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";



export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
    >
      <body className="min-h-full flex flex-col">
        
        {children}
        
        <footer className="flex1 align-center justify-center text-center">© Martin Bacqueville 2026</footer>
      </body>
    </html>
    
  );
}
