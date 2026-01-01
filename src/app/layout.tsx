import React from 'react';
import '../styles/index.css';
import { generateOrganizationSchema, generateWebSiteSchema, renderSchemaScript } from '@/utils/schema-markup';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  title: 'ConvertFreely - Free Online File Conversion Tools',
  description: 'Free online file conversion tools for PDF, images, documents, and more. Fast, secure, and easy to use. Convert, compress, and edit files without registration.',
  keywords: 'file converter, pdf converter, image converter, document converter, free online tools',
  openGraph: {
    title: 'ConvertFreely - Free Online File Conversion Tools',
    description: 'Free online file conversion tools for PDF, images, documents, and more.',
    url: 'https://convertfreely.com',
    siteName: 'ConvertFreely',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ConvertFreely - Free Online File Conversion Tools',
    description: 'Free online file conversion tools for PDF, images, documents, and more.',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' }
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Generate organization and website schema
  const organizationSchema = generateOrganizationSchema();
  const websiteSchema = generateWebSiteSchema();

  return (
    <html lang="en">
      <head>
        {/* JSON-LD Schema Markup for Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: renderSchemaScript(organizationSchema) }}
        />
        {/* JSON-LD Schema Markup for WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: renderSchemaScript(websiteSchema) }}
        />

        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fconvertfre2935back.builtwithrocket.new&_be=https%3A%2F%2Fapplication.rocket.new&_v=0.1.12" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.2" /></head>
      <body>{children}
</body>
    </html>
  );
}
