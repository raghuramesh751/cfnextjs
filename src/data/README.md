# SEO Configuration System

This directory contains the centralized SEO configuration for all 50+ tools in the application.

## Files

- **tools-seo-config.json** - Main JSON configuration file containing SEO data for all tools
- **tools-seo-config.ts** - TypeScript utility functions to access and query SEO data

## JSON Structure

Each tool in the configuration has the following structure:

```json
{
  "id": "1",
  "name": "PDF to Word",
  "slug": "pdf-to-word",
  "category": "pdf",
  "seo": {
    "metaTitle": "PDF to Word Converter - Free Online PDF to DOCX Tool",
    "metaDescription": "Convert PDF documents to editable Word files instantly...",
    "keywords": "pdf to word, pdf to docx, convert pdf to word...",
    "ogTitle": "Free PDF to Word Converter Online",
    "ogDescription": "Transform your PDF files into editable Word documents..."
  }
}
```

## Categories

Tools are organized into the following categories:
- **pdf** - PDF manipulation tools (20 tools)
- **image** - Image editing and conversion tools (17 tools)
- **document** - Document conversion tools (5 tools)
- **utility** - General utility tools (6 tools)
- **developer** - Developer tools (6 tools)

## Usage Examples

### Import the utility functions

```typescript
import {
  getToolSEOById,
  getToolSEOBySlug,
  getToolById,
  getAllTools,
  getToolsByCategory,
  searchTools
} from '@/data/tools-seo-config';
```

### Get SEO data for a specific tool

```typescript
// By ID
const seoData = getToolSEOById('1');
console.log(seoData?.metaTitle); // "PDF to Word Converter - Free Online PDF to DOCX Tool"

// By slug
const seoData = getToolSEOBySlug('pdf-to-word');
console.log(seoData?.metaDescription);
```

### Use in Next.js metadata

```typescript
import { Metadata } from 'next';
import { getToolSEOById } from '@/data/tools-seo-config';

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const seoData = getToolSEOById(params.id);
  
  if (!seoData) {
    return {
      title: 'Tool Not Found',
      description: 'The requested tool could not be found.'
    };
  }

  return {
    title: seoData.metaTitle,
    description: seoData.metaDescription,
    keywords: seoData.keywords,
    openGraph: {
      title: seoData.ogTitle,
      description: seoData.ogDescription,
    },
    twitter: {
      card: 'summary_large_image',
      title: seoData.ogTitle,
      description: seoData.ogDescription,
    }
  };
}
```

### Get all tools in a category

```typescript
const pdfTools = getToolsByCategory('pdf');
console.log(pdfTools.length); // 20
```

### Search tools

```typescript
const results = searchTools('compress');
// Returns tools matching "compress" in name or SEO data
```

### Get all tools for listing

```typescript
const allTools = getAllTools();
allTools.forEach(tool => {
  console.log(`${tool.name} - ${tool.seo.metaTitle}`);
});
```

## Bulk SEO Updates

To update SEO data for multiple tools:

1. Open `tools-seo-config.json`
2. Find the tool(s) by `id` or `name`
3. Update the SEO fields as needed
4. Save the file
5. No code changes required - the application will automatically use the updated data

### Example: Update meta title for multiple tools

```json
{
  "id": "1",
  "seo": {
    "metaTitle": "NEW TITLE HERE",
    // ... other fields remain unchanged
  }
}
```

## SEO Fields Explained

- **metaTitle** - Page title shown in browser tab and search results (50-60 characters ideal)
- **metaDescription** - Description shown in search results (150-160 characters ideal)
- **keywords** - Comma-separated keywords for SEO (6-10 keywords recommended)
- **ogTitle** - Title for social media sharing (Open Graph)
- **ogDescription** - Description for social media sharing

## Best Practices

1. **Keep titles concise** - Aim for 50-60 characters for metaTitle
2. **Write compelling descriptions** - Use 150-160 characters for metaDescription
3. **Use relevant keywords** - Include primary and secondary keywords naturally
4. **Maintain consistency** - Use similar patterns across similar tools
5. **Update regularly** - Review and update SEO data based on performance metrics

## Adding New Tools

To add a new tool to the configuration:

1. Open `tools-seo-config.json`
2. Add a new object to the `tools` array:

```json
{
  "id": "55",
  "name": "New Tool Name",
  "slug": "new-tool-slug",
  "category": "pdf",
  "seo": {
    "metaTitle": "New Tool - Description",
    "metaDescription": "Detailed description of what the tool does...",
    "keywords": "keyword1, keyword2, keyword3",
    "ogTitle": "Social media title",
    "ogDescription": "Social media description"
  }
}
```

3. Save the file
4. The new tool will be automatically available through the utility functions

## TypeScript Support

All utility functions are fully typed with TypeScript interfaces:

```typescript
interface ToolSEO {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
}

interface ToolConfig {
  id: string;
  name: string;
  slug: string;
  category: string;
  seo: ToolSEO;
}
```

## Performance

- The JSON file is loaded once at build time
- All queries are performed in-memory with O(n) complexity
- No database queries or API calls required
- Suitable for static site generation (SSG) and server-side rendering (SSR)

## Maintenance

Regular maintenance tasks:

1. **Review SEO performance** - Check which tools rank well and update others accordingly
2. **Update keywords** - Add trending keywords based on search analytics
3. **Refresh descriptions** - Keep content fresh and relevant
4. **Check for duplicates** - Ensure each tool has unique SEO data
5. **Validate JSON** - Use a JSON validator to ensure proper formatting