import './globals.css';

export const metadata = {
  title: 'Mohammad Anas | Graphic Designer & Visual Artist',
  description:
    "Portfolio of Mohammad Anas — Graphic Designer and Visual Artist pursuing BVA at Aligarh Muslim University. Specializing in brand identity, logo design, campaign creative direction, social media design, packaging, and visual storytelling.",
  keywords: [
    'Mohammad Anas',
    'Graphic Designer',
    'Visual Artist',
    'Brand Identity',
    'Logo Design',
    'Campaign Design',
    'Packaging Design',
    'Aligarh Muslim University',
    'Portfolio',
  ],
  authors: [{ name: 'Mohammad Anas' }],
  openGraph: {
    title: 'Mohammad Anas | Graphic Designer & Visual Artist',
    description:
      'Crafting impactful visual identities, branding, packaging, social media creatives, and marketing campaigns.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
