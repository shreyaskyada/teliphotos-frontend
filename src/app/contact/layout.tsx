import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Email Telephotos about bugs, ideas, privacy questions, data deletion or copyright reports.',
  openGraph: {
    images: [{ url: '/api/og?title=Contact%20Us', width: 1200, height: 630, alt: 'Contact' }],
    title: 'Contact',
    description: 'Email Telephotos about bugs, ideas, privacy questions, data deletion or copyright reports.',
    url: 'https://telephotos.app/contact',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact',
    images: ['/api/og?title=Contact%20Us'],
  },
  alternates: {
    canonical: 'https://telephotos.app/contact',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
