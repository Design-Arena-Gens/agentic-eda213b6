import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'NovaPulse | Intelligent Growth Platform',
  description:
    'NovaPulse helps modern teams align their go-to-market strategy, automate customer journeys, and illuminate the path to sustainable growth.',
  openGraph: {
    title: 'NovaPulse | Intelligent Growth Platform',
    description:
      'NovaPulse helps modern teams align their go-to-market strategy, automate customer journeys, and illuminate the path to sustainable growth.',
    url: 'https://agentic-eda213b6.vercel.app',
    siteName: 'NovaPulse',
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@novapulse',
    title: 'NovaPulse | Intelligent Growth Platform',
    description:
      'NovaPulse helps modern teams align their go-to-market strategy, automate customer journeys, and illuminate the path to sustainable growth.'
  }
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-950/[0.02]">
        {children}
      </body>
    </html>
  );
}
