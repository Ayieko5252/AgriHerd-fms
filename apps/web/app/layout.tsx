import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AgriHerd — AI-powered Farm Management System',
  description:
    'Digitize livestock and aquaculture from birth to sale: breeding, production, health, feed, finance, IoT and AI — for every kind of farm.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
