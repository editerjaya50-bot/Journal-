import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'TradePilot AI — Smart Trading Journal & Analytics',
  description:
    'Track trades, analyze performance, and get AI-powered coaching to improve your trading edge.',
  openGraph: {
    title: 'TradePilot AI',
    description: 'Smart trading journal, analytics, and AI coaching platform.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={cn(inter.variable, 'font-sans')}>
        {children}
      </body>
    </html>
  );
}
