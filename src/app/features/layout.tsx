import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Features',
  description: 'What Telephotos does today: a day-by-day photo grid, a full-screen viewer with swipe and zoom, channel albums, bulk upload and bulk delete.',
  openGraph: {
    images: [{ url: '/api/og?title=Features', width: 1200, height: 630, alt: 'Features' }],
    title: 'Features',
    description: 'What Telephotos does today: a day-by-day photo grid, a full-screen viewer with swipe and zoom, channel albums, bulk upload and bulk delete.',
    url: 'https://telephotos.app/features',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Features',
    images: ['/api/og?title=Features'],
  },
  alternates: {
    canonical: 'https://telephotos.app/features',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
