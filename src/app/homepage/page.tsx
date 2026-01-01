import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HomepageInteractive from './components/HomepageInteractive';
import { generateBreadcrumbSchema, renderSchemaScript } from '@/utils/schema-markup';

export const metadata: Metadata = {
  title: 'ConvertFreely - Free Online File Conversion Tools',
  description: 'Free online file conversion tools for PDF, images, documents, and more. Fast, secure, and easy to use. Convert, compress, and edit files without registration.',
  keywords: 'file converter, pdf converter, image converter, document converter, free online tools',
  openGraph: {
    title: 'ConvertFreely - Free Online File Conversion Tools',
    description: 'Free online file conversion tools for PDF, images, documents, and more.',
    url: 'https://convertfreely.com',
  },
};

export default function Homepage() {
  // Generate breadcrumb schema for homepage
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://convertfreely.com' },
  ]);

  return (
    <>
      {/* JSON-LD Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderSchemaScript(breadcrumbSchema) }}
      />
      <main className="min-h-screen bg-background">
        <Header />
        <HomepageInteractive />
      </main>
    </>
  );
}