import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cricket Babywear | VK Inspired Baby Boy Outfits',
  description: 'Shop cricket-inspired baby boy outfits, onesies, and jerseys. Cozy, cute, match-day ready.',
  keywords: ['Virat Kohli', 'baby boy dress', 'cricket jersey baby', 'onesie', 'India cricket'],
  openGraph: {
    title: 'Cricket Babywear',
    description: 'VK-inspired baby boy outfits for match day and every day.',
    url: 'https://agentic-515265c4.vercel.app',
    siteName: 'Cricket Babywear',
    images: [
      { url: 'https://images.unsplash.com/photo-1542843137-66f1b2a1f6b3?q=80&w=1600&auto=format&fit=crop' }
    ],
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cricket Babywear',
    description: 'VK-inspired baby boy outfits for match day and every day.'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
