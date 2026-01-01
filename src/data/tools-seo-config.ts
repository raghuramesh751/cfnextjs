import toolsSeoConfig from './tools-seo-config.json';

export interface ToolSEO {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage?: string;
}

export interface SchemaRating {
  ratingValue: number;
  ratingCount: number;
  bestRating: number;
  worstRating: number;
}

export interface SchemaReview {
  author: string;
  datePublished: string;
  reviewBody: string;
  reviewRating: {
    ratingValue: number;
    bestRating: number;
  };
}

export interface ToolSchema {
  rating: SchemaRating;
  reviews: SchemaReview[];
}

export interface ToolConfig {
  id: string;
  name: string;
  slug: string;
  category: string;
  seo: ToolSEO;
  schema?: ToolSchema;
}

export interface ToolsSEOData {
  tools: ToolConfig[];
}

/**
 * Get SEO data for a specific tool by ID
 */
export const getToolSEOById = (toolId: string): ToolSEO | null => {
  const tool = toolsSeoConfig.tools.find((t) => t.id === toolId);
  return tool ? tool.seo : null;
};

/**
 * Get SEO data for a specific tool by slug
 */
export const getToolSEOBySlug = (slug: string): ToolSEO | null => {
  const tool = toolsSeoConfig.tools.find((t) => t.slug === slug);
  return tool ? tool.seo : null;
};

/**
 * Get complete tool configuration by ID
 */
export const getToolById = (toolId: string): ToolConfig | null => {
  return toolsSeoConfig.tools.find((t) => t.id === toolId) || null;
};

/**
 * Get complete tool configuration by slug
 */
export const getToolBySlug = (slug: string): ToolConfig | null => {
  return toolsSeoConfig.tools.find((t) => t.slug === slug) || null;
};

/**
 * Get all tools for a specific category
 */
export const getToolsByCategory = (category: string): ToolConfig[] => {
  return toolsSeoConfig.tools.filter((t) => t.category === category);
};

/**
 * Get all available categories
 */
export const getAllCategories = (): string[] => {
  const categories = new Set(toolsSeoConfig.tools.map((t) => t.category));
  return Array.from(categories);
};

/**
 * Get all tools
 */
export const getAllTools = (): ToolConfig[] => {
  return toolsSeoConfig.tools;
};

/**
 * Search tools by name or description in SEO data
 */
export const searchTools = (query: string): ToolConfig[] => {
  const lowerQuery = query.toLowerCase();
  return toolsSeoConfig.tools.filter(
    (t) =>
      t.name.toLowerCase().includes(lowerQuery) ||
      t.seo.metaTitle.toLowerCase().includes(lowerQuery) ||
      t.seo.metaDescription.toLowerCase().includes(lowerQuery)
  );
};

export default toolsSeoConfig;