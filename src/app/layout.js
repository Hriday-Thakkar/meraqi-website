import './globals.css';

export const metadata = {
  title: 'Meraqi, Inc. — Launching TAM',
  description: 'Meraqi is launching TAM — an intelligent platform built to transform financial due diligence. From document ingestion to decision-ready insights.',
  keywords: 'TAM, Meraqi, financial due diligence, AI, M&A, transaction analysis, private equity',
  openGraph: {
    title: 'Meraqi, Inc. — Launching TAM',
    description: 'Intelligent financial due diligence, redefined.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Syne:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg-primary text-ink-primary antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
