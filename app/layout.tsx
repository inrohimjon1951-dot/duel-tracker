import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DUEL — Muhammadyusuf vs Shavkatjon',
  description: '10-kun yoki 30-kun bellashuvi',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body className="scanlines grid-bg">
        {children}
      </body>
    </html>
  );
}
