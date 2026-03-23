import { Metadata } from 'next';
import { FastSpringProvider } from "./context/FastSpringContext";

// This ONLY works in Server Components (no 'use client')
export const metadata: Metadata = {
  title: 'FastSpring NextJS Demo',
  description: 'A technical demo of FastSpring SBL with Next.js',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* FastSpringProvider is a Client Component, which is fine to nesting here */}
        <FastSpringProvider>
          {children}
        </FastSpringProvider>
      </body>
    </html>
  );
}