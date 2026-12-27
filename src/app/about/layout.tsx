import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'Why Telephotos exists: a proper photo gallery for the storage you already have in Telegram, with no copies kept on our side.',
  openGraph: {
    images: [{ url: '/api/og?title=About%20Us', width: 1200, height: 630, alt: 'About' }],
    title: 'About',
    description: 'Why Telephotos exists: a proper photo gallery for the storage you already have in Telegram, with no copies kept on our side.',
    url: 'https://telephotos.app/about',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About',
    images: ['/api/og?title=About%20Us'],
  },
  alternates: {
    canonical: 'https://telephotos.app/about',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
