/**
 * Example: How to use the SEO configuration in your Next.js pages
 * 
 * This file demonstrates various ways to integrate the centralized SEO data
 * into your application components and pages.
 */

import { Metadata } from 'next';
import { getToolSEOById, getToolById, getAllTools, getToolsByCategory,  } from '@/data/tools-seo-config';

// ============================================
// Example 1: Generate metadata for a tool page
// ============================================

export async function generateToolMetadata(toolId: string): Promise<Metadata> {
  const seoData = getToolSEOById(toolId);

  if (!seoData) {
    return {
      title: 'Tool Not Found',
      description: 'The requested tool could not be found.',
    };
  }

  return {
    title: seoData.metaTitle,
    description: seoData.metaDescription,
    keywords: seoData.keywords,
    openGraph: {
      title: seoData.ogTitle,
      description: seoData.ogDescription,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: seoData.ogTitle,
      description: seoData.ogDescription,
    },
  };
}

// ============================================
// Example 2: Use in a dynamic route page
// ============================================

// In your page.tsx file:
// export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
//   return generateToolMetadata(params.slug);
// }

// ============================================
// Example 3: Get tool data for rendering
// ============================================

export function ToolPageExample({ toolId }: { toolId: string }) {
  const tool = getToolById(toolId);

  if (!tool) {
    return <div>Tool not found</div>;
  }

  return (
    <div>
      <h1>{tool.name}</h1>
      <p>{tool.seo.metaDescription}</p>
      {/* Your tool component here */}
    </div>
  );
}

// ============================================
// Example 4: Generate static paths for all tools
// ============================================

export function generateStaticParams() {
  const allTools = getAllTools();
  
  return allTools.map((tool) => ({
    slug: tool.slug,
  }));
}

// ============================================
// Example 5: Category page with SEO
// ============================================

export async function generateCategoryMetadata(category: string): Promise<Metadata> {
  const tools = getToolsByCategory(category);
  const categoryNames: Record<string, string> = {
    pdf: 'PDF Tools',
    image: 'Image Tools',
    document: 'Document Tools',
    utility: 'Utility Tools',
    developer: 'Developer Tools',
  };

  const categoryName = categoryNames[category] || 'Tools';

  return {
    title: `${categoryName} - Free Online Conversion Tools`,
    description: `Browse ${tools.length} professional ${categoryName.toLowerCase()} for file conversion, editing, and optimization. Free and secure.`,
    keywords: tools.map((t) => t.name).join(', '),
  };
}

// ============================================
// Example 6: Tool listing with SEO data
// ============================================

export function ToolsListExample({ category }: { category: string }) {
  const tools = category === 'all' ? getAllTools() : getToolsByCategory(category);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {tools.map((tool) => (
        <div key={tool.id} className="border rounded-lg p-6">
          <h3 className="text-xl font-bold mb-2">{tool.name}</h3>
          <p className="text-gray-600 mb-4">{tool.seo.metaDescription}</p>
          <a
            href={`/tools/${tool.slug}`}
            className="text-blue-600 hover:underline"
          >
            Learn more →
          </a>
        </div>
      ))}
    </div>
  );
}

// ============================================
// Example 7: Add structured data (JSON-LD)
// ============================================

export function generateToolStructuredData(toolId: string) {
  const tool = getToolById(toolId);

  if (!tool) return null;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    description: tool.seo.metaDescription,
    applicationCategory: 'UtilityApplication',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    operatingSystem: 'Web Browser',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

// ============================================
// Example 8: Breadcrumb with SEO
// ============================================

export function ToolBreadcrumb({ toolId }: { toolId: string }) {
  const tool = getToolById(toolId);

  if (!tool) return null;

  const breadcrumbData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://yoursite.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Tools',
        item: 'https://yoursite.com/tools',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: tool.name,
        item: `https://yoursite.com/tools/${tool.slug}`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
    />
  );
}

// ============================================
// Example 9: Sitemap generation
// ============================================

export function generateSitemapUrls() {
  const allTools = getAllTools();
  const baseUrl = 'https://yoursite.com';

  return allTools.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));
}

// ============================================
// Example 10: Search functionality
// ============================================

export function ToolSearchExample({ query }: { query: string }) {
  const allTools = getAllTools();
  const filteredTools = allTools.filter(
    (tool) =>
      tool.name.toLowerCase().includes(query.toLowerCase()) ||
      tool.seo.metaDescription.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h2>Search Results for "{query}"</h2>
      <p>{filteredTools.length} tools found</p>
      <div className="space-y-4">
        {filteredTools.map((tool) => (
          <div key={tool.id} className="border-b pb-4">
            <h3 className="font-bold">{tool.name}</h3>
            <p className="text-sm text-gray-600">{tool.seo.metaDescription}</p>
          </div>
        ))}
      </div>
    </div>
  );
}