/**
 * JSON-LD Schema Markup Utilities for SEO
 * Generates structured data for Google rich results
 */

export interface AggregateRating {
  ratingValue: number;
  ratingCount: number;
  bestRating?: number;
  worstRating?: number;
}

export interface Review {
  author: string;
  datePublished: string;
  reviewBody: string;
  reviewRating: {
    ratingValue: number;
    bestRating?: number;
  };
}

export interface SoftwareApplicationSchema {
  '@context': 'https://schema.org';
  '@type': 'SoftwareApplication';
  name: string;
  description: string;
  url: string;
  applicationCategory: string;
  operatingSystem: string;
  offers: {
    '@type': 'Offer';
    price: string;
    priceCurrency: string;
  };
  aggregateRating?: {
    '@type': 'AggregateRating';
    ratingValue: number;
    ratingCount: number;
    bestRating: number;
    worstRating: number;
  };
  review?: Array<{
    '@type': 'Review';
    author: {
      '@type': 'Person';
      name: string;
    };
    datePublished: string;
    reviewBody: string;
    reviewRating: {
      '@type': 'Rating';
      ratingValue: number;
      bestRating: number;
    };
  }>;
}

export interface ProductSchema {
  '@context': 'https://schema.org';
  '@type': 'Product';
  name: string;
  description: string;
  image?: string;
  brand: {
    '@type': 'Brand';
    name: string;
  };
  offers: {
    '@type': 'Offer';
    price: string;
    priceCurrency: string;
    availability: string;
  };
  aggregateRating?: {
    '@type': 'AggregateRating';
    ratingValue: number;
    ratingCount: number;
    bestRating: number;
    worstRating: number;
  };
  review?: Array<{
    '@type': 'Review';
    author: {
      '@type': 'Person';
      name: string;
    };
    datePublished: string;
    reviewBody: string;
    reviewRating: {
      '@type': 'Rating';
      ratingValue: number;
      bestRating: number;
    };
  }>;
}

export interface OrganizationSchema {
  '@context': 'https://schema.org';
  '@type': 'Organization';
  name: string;
  url: string;
  logo: string;
  description: string;
  sameAs: string[];
}

export interface WebSiteSchema {
  '@context': 'https://schema.org';
  '@type': 'WebSite';
  name: string;
  url: string;
  description: string;
  potentialAction: {
    '@type': 'SearchAction';
    target: string;
    'query-input': string;
  };
}

export interface BreadcrumbSchema {
  '@context': 'https://schema.org';
  '@type': 'BreadcrumbList';
  itemListElement: Array<{
    '@type': 'ListItem';
    position: number;
    name: string;
    item: string;
  }>;
}

export interface CollectionPageSchema {
  '@context': 'https://schema.org';
  '@type': 'CollectionPage';
  name: string;
  description: string;
  url: string;
  mainEntity: {
    '@type': 'ItemList';
    numberOfItems: number;
    itemListElement: Array<{
      '@type': 'ListItem';
      position: number;
      url: string;
      name: string;
    }>;
  };
}

/**
 * Generate SoftwareApplication schema for tool pages
 */
export const generateSoftwareApplicationSchema = (
toolName: string,
description: string,
url: string,
category: string,
rating?: AggregateRating,
reviews?: Review[])
: SoftwareApplicationSchema => {
  const schema: SoftwareApplicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: toolName,
    description: description,
    url: url,
    applicationCategory: category,
    operatingSystem: 'Web Browser',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    }
  };

  if (rating) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: rating.ratingValue,
      ratingCount: rating.ratingCount,
      bestRating: rating.bestRating || 5,
      worstRating: rating.worstRating || 1
    };
  }

  if (reviews && reviews.length > 0) {
    schema.review = reviews.map((review) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: review.author
      },
      datePublished: review.datePublished,
      reviewBody: review.reviewBody,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.reviewRating.ratingValue,
        bestRating: review.reviewRating.bestRating || 5
      }
    }));
  }

  return schema;
};

/**
 * Generate Product schema for tool pages
 */
export const generateProductSchema = (
toolName: string,
description: string,
imageUrl: string | undefined,
rating?: AggregateRating,
reviews?: Review[])
: ProductSchema => {
  const schema: ProductSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: toolName,
    description: description,
    brand: {
      '@type': 'Brand',
      name: 'ConvertFreely'
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock'
    }
  };

  if (imageUrl) {
    schema.image = imageUrl;
  }

  if (rating) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: rating.ratingValue,
      ratingCount: rating.ratingCount,
      bestRating: rating.bestRating || 5,
      worstRating: rating.worstRating || 1
    };
  }

  if (reviews && reviews.length > 0) {
    schema.review = reviews.map((review) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: review.author
      },
      datePublished: review.datePublished,
      reviewBody: review.reviewBody,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.reviewRating.ratingValue,
        bestRating: review.reviewRating.bestRating || 5
      }
    }));
  }

  return schema;
};

/**
 * Generate Organization schema
 */
export const generateOrganizationSchema = (): OrganizationSchema => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ConvertFreely',
    url: 'https://convertfreely.com',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1656b4348-1766518614925.png",
    description: 'Free online file conversion tools for PDF, images, documents, and more. Fast, secure, and easy to use.',
    sameAs: [
    'https://twitter.com/convertfreely',
    'https://facebook.com/convertfreely',
    'https://linkedin.com/company/convertfreely']

  };
};

/**
 * Generate WebSite schema with search action
 */
export const generateWebSiteSchema = (): WebSiteSchema => {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ConvertFreely',
    url: 'https://convertfreely.com',
    description: 'Free online file conversion tools for all your needs',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://convertfreely.com/search?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  };
};

/**
 * Generate BreadcrumbList schema
 */
export const generateBreadcrumbSchema = (
breadcrumbs: Array<{name: string;url: string;}>)
: BreadcrumbSchema => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url
    }))
  };
};

/**
 * Generate CollectionPage schema for category pages
 */
export const generateCollectionPageSchema = (
categoryName: string,
description: string,
url: string,
tools: Array<{name: string;url: string;}>)
: CollectionPageSchema => {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: categoryName,
    description: description,
    url: url,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: tools.length,
      itemListElement: tools.map((tool, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: tool.url,
        name: tool.name
      }))
    }
  };
};

/**
 * Render JSON-LD script tag
 */
export const renderSchemaScript = (schema: object): string => {
  return JSON.stringify(schema);
};