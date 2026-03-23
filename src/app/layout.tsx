import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Blowing It',
  description: 'Share failure stories and lessons learned.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-midnight via-dune to-slate-900">{children}</body>
    </html>
  );
}
