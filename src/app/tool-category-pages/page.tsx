import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import CategoryPageInteractive from './components/CategoryPageInteractive';
import { generateCollectionPageSchema, generateBreadcrumbSchema, renderSchemaScript } from '@/utils/schema-markup';

export const metadata: Metadata = {
  title: 'Tool Categories - ConvertFreely',
  description: 'Explore our comprehensive collection of file conversion tools organized by category. Image tools, PDF tools, document converters, and more professional utilities at zero cost.',
  openGraph: {
    title: 'Tool Categories - ConvertFreely',
    description: 'Explore our comprehensive collection of file conversion tools organized by category.',
    url: 'https://convertfreely.com/categories',
  },
};

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  iconColor: string;
  formats: string[];
  isNew?: boolean;
  isPopular?: boolean;
  href: string;
  category: string;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  count: number;
  title: string;
  description: string;
}

export default function ToolCategoryPage() {
  const categories: Category[] = [
  {
    id: 'image',
    name: 'Image Tools',
    icon: 'PhotoIcon',
    color: 'bg-secondary',
    count: 12,
    title: 'Image Tools',
    description: 'Professional image conversion, compression, and optimization tools. Transform between formats, reduce file sizes, and enhance image quality with enterprise-grade processing.'
  },
  {
    id: 'pdf',
    name: 'PDF Tools',
    icon: 'DocumentTextIcon',
    color: 'bg-accent',
    count: 10,
    title: 'PDF Tools',
    description: 'Comprehensive PDF manipulation suite for merging, splitting, compressing, and converting documents. Handle PDFs with professional precision and maintain document integrity.'
  },
  {
    id: 'document',
    name: 'Document Tools',
    icon: 'DocumentIcon',
    color: 'bg-warning',
    count: 8,
    title: 'Document Tools',
    description: 'Convert and optimize text documents across multiple formats. Word, Excel, PowerPoint, and plain text conversions with formatting preservation and batch processing support.'
  },
  {
    id: 'utility',
    name: 'Utility Tools',
    icon: 'WrenchScrewdriverIcon',
    color: 'bg-primary',
    count: 15,
    title: 'Utility Tools',
    description: 'Essential utilities for everyday file operations. QR code generation, file encryption, metadata editing, and specialized conversion tools for unique use cases.'
  },
  {
    id: 'developer',
    name: 'Developer Tools',
    icon: 'CodeBracketIcon',
    color: 'bg-gradient-to-br from-purple-600 to-purple-500',
    count: 9,
    title: 'Developer Tools',
    description: 'Technical tools for developers and power users. JSON/XML converters, code formatters, API testing utilities, and data transformation tools with advanced options.'
  }];


  const tools: Tool[] = [
  {
    id: 'jpg-to-png',
    name: 'JPG to PNG Converter',
    description: 'Convert JPG images to PNG format with transparency support and lossless quality preservation',
    icon: 'PhotoIcon',
    iconColor: 'bg-secondary',
    formats: ['JPG', 'JPEG', 'PNG', 'WebP'],
    isPopular: true,
    href: '/individual-tool-pages',
    category: 'image'
  },
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    description: 'Reduce image file sizes by up to 90% while maintaining visual quality using smart compression',
    icon: 'ArrowsPointingInIcon',
    iconColor: 'bg-secondary',
    formats: ['JPG', 'PNG', 'WebP', 'GIF'],
    isNew: true,
    isPopular: true,
    href: '/individual-tool-pages',
    category: 'image'
  },
  {
    id: 'png-to-jpg',
    name: 'PNG to JPG Converter',
    description: 'Convert PNG images to JPG format with customizable quality settings and background color options',
    icon: 'ArrowsRightLeftIcon',
    iconColor: 'bg-secondary',
    formats: ['PNG', 'JPG', 'JPEG'],
    href: '/individual-tool-pages',
    category: 'image'
  },
  {
    id: 'webp-converter',
    name: 'WebP Converter',
    description: 'Convert images to modern WebP format for faster web loading and better compression ratios',
    icon: 'BoltIcon',
    iconColor: 'bg-secondary',
    formats: ['JPG', 'PNG', 'WebP', 'GIF'],
    isNew: true,
    href: '/individual-tool-pages',
    category: 'image'
  },
  {
    id: 'image-resizer',
    name: 'Image Resizer',
    description: 'Resize images to specific dimensions or percentages while maintaining aspect ratio and quality',
    icon: 'ArrowsPointingOutIcon',
    iconColor: 'bg-secondary',
    formats: ['JPG', 'PNG', 'WebP', 'GIF', 'BMP'],
    isPopular: true,
    href: '/individual-tool-pages',
    category: 'image'
  },
  {
    id: 'image-cropper',
    name: 'Image Cropper',
    description: 'Crop images to custom dimensions with preset aspect ratios and freeform selection tools',
    icon: 'ScissorsIcon',
    iconColor: 'bg-secondary',
    formats: ['JPG', 'PNG', 'WebP', 'GIF'],
    href: '/individual-tool-pages',
    category: 'image'
  },
  {
    id: 'pdf-merger',
    name: 'PDF Merger',
    description: 'Combine multiple PDF files into a single document with custom page ordering and organization',
    icon: 'DocumentPlusIcon',
    iconColor: 'bg-accent',
    formats: ['PDF'],
    isPopular: true,
    href: '/individual-tool-pages',
    category: 'pdf'
  },
  {
    id: 'pdf-splitter',
    name: 'PDF Splitter',
    description: 'Split large PDF files into smaller documents by page ranges or extract specific pages',
    icon: 'DocumentMinusIcon',
    iconColor: 'bg-accent',
    formats: ['PDF'],
    href: '/individual-tool-pages',
    category: 'pdf'
  },
  {
    id: 'pdf-compressor',
    name: 'PDF Compressor',
    description: 'Reduce PDF file sizes significantly while maintaining readability and document structure',
    icon: 'ArrowsPointingInIcon',
    iconColor: 'bg-accent',
    formats: ['PDF'],
    isNew: true,
    isPopular: true,
    href: '/individual-tool-pages',
    category: 'pdf'
  },
  {
    id: 'pdf-to-word',
    name: 'PDF to Word Converter',
    description: 'Convert PDF documents to editable Word format with layout and formatting preservation',
    icon: 'DocumentArrowUpIcon',
    iconColor: 'bg-accent',
    formats: ['PDF', 'DOCX', 'DOC'],
    isPopular: true,
    href: '/individual-tool-pages',
    category: 'pdf'
  },
  {
    id: 'word-to-pdf',
    name: 'Word to PDF Converter',
    description: 'Convert Word documents to PDF format with professional quality and formatting retention',
    icon: 'DocumentArrowDownIcon',
    iconColor: 'bg-accent',
    formats: ['DOCX', 'DOC', 'PDF'],
    href: '/individual-tool-pages',
    category: 'pdf'
  },
  {
    id: 'pdf-to-image',
    name: 'PDF to Image Converter',
    description: 'Extract pages from PDF files as high-quality images in multiple formats',
    icon: 'PhotoIcon',
    iconColor: 'bg-accent',
    formats: ['PDF', 'JPG', 'PNG', 'WebP'],
    href: '/individual-tool-pages',
    category: 'pdf'
  },
  {
    id: 'word-to-pdf-doc',
    name: 'Word to PDF',
    description: 'Convert Microsoft Word documents to PDF with formatting preservation and professional output',
    icon: 'DocumentTextIcon',
    iconColor: 'bg-warning',
    formats: ['DOCX', 'DOC', 'PDF'],
    isPopular: true,
    href: '/individual-tool-pages',
    category: 'document'
  },
  {
    id: 'excel-to-pdf',
    name: 'Excel to PDF',
    description: 'Transform Excel spreadsheets into PDF documents with table formatting and layout retention',
    icon: 'TableCellsIcon',
    iconColor: 'bg-warning',
    formats: ['XLSX', 'XLS', 'PDF'],
    href: '/individual-tool-pages',
    category: 'document'
  },
  {
    id: 'ppt-to-pdf',
    name: 'PowerPoint to PDF',
    description: 'Convert PowerPoint presentations to PDF format while maintaining slide layouts and animations',
    icon: 'PresentationChartBarIcon',
    iconColor: 'bg-warning',
    formats: ['PPTX', 'PPT', 'PDF'],
    href: '/individual-tool-pages',
    category: 'document'
  },
  {
    id: 'txt-to-pdf',
    name: 'Text to PDF',
    description: 'Convert plain text files to formatted PDF documents with customizable fonts and layouts',
    icon: 'DocumentIcon',
    iconColor: 'bg-warning',
    formats: ['TXT', 'PDF'],
    href: '/individual-tool-pages',
    category: 'document'
  },
  {
    id: 'csv-to-excel',
    name: 'CSV to Excel',
    description: 'Transform CSV files into Excel spreadsheets with automatic column detection and formatting',
    icon: 'TableCellsIcon',
    iconColor: 'bg-warning',
    formats: ['CSV', 'XLSX', 'XLS'],
    isNew: true,
    href: '/individual-tool-pages',
    category: 'document'
  },
  {
    id: 'markdown-to-html',
    name: 'Markdown to HTML',
    description: 'Convert Markdown documents to HTML with syntax highlighting and custom styling options',
    icon: 'CodeBracketIcon',
    iconColor: 'bg-warning',
    formats: ['MD', 'HTML'],
    href: '/individual-tool-pages',
    category: 'document'
  },
  {
    id: 'qr-generator',
    name: 'QR Code Generator',
    description: 'Create customizable QR codes for URLs, text, contact info, and more with multiple formats',
    icon: 'QrCodeIcon',
    iconColor: 'bg-primary',
    formats: ['PNG', 'SVG', 'PDF'],
    isPopular: true,
    href: '/individual-tool-pages',
    category: 'utility'
  },
  {
    id: 'barcode-generator',
    name: 'Barcode Generator',
    description: 'Generate various barcode formats including UPC, EAN, Code128, and QR codes for products',
    icon: 'ViewColumnsIcon',
    iconColor: 'bg-primary',
    formats: ['PNG', 'SVG', 'PDF'],
    href: '/individual-tool-pages',
    category: 'utility'
  },
  {
    id: 'password-generator',
    name: 'Password Generator',
    description: 'Create strong, secure passwords with customizable length and character requirements',
    icon: 'KeyIcon',
    iconColor: 'bg-primary',
    formats: ['TXT'],
    isNew: true,
    href: '/individual-tool-pages',
    category: 'utility'
  },
  {
    id: 'hash-generator',
    name: 'Hash Generator',
    description: 'Generate cryptographic hashes using MD5, SHA-1, SHA-256, and other algorithms',
    icon: 'FingerPrintIcon',
    iconColor: 'bg-primary',
    formats: ['TXT'],
    href: '/individual-tool-pages',
    category: 'utility'
  },
  {
    id: 'base64-encoder',
    name: 'Base64 Encoder/Decoder',
    description: 'Encode and decode text and files to/from Base64 format for data transmission',
    icon: 'CommandLineIcon',
    iconColor: 'bg-primary',
    formats: ['TXT', 'Binary'],
    href: '/individual-tool-pages',
    category: 'utility'
  },
  {
    id: 'url-encoder',
    name: 'URL Encoder/Decoder',
    description: 'Encode and decode URLs for safe transmission and proper formatting in web applications',
    icon: 'LinkIcon',
    iconColor: 'bg-primary',
    formats: ['TXT'],
    href: '/individual-tool-pages',
    category: 'utility'
  },
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    description: 'Format, validate, and beautify JSON data with syntax highlighting and error detection',
    icon: 'CodeBracketIcon',
    iconColor: 'bg-gradient-to-br from-purple-600 to-purple-500',
    formats: ['JSON'],
    isPopular: true,
    href: '/individual-tool-pages',
    category: 'developer'
  },
  {
    id: 'xml-formatter',
    name: 'XML Formatter',
    description: 'Format and validate XML documents with proper indentation and syntax checking',
    icon: 'DocumentTextIcon',
    iconColor: 'bg-gradient-to-br from-purple-600 to-purple-500',
    formats: ['XML'],
    href: '/individual-tool-pages',
    category: 'developer'
  },
  {
    id: 'json-to-xml',
    name: 'JSON to XML Converter',
    description: 'Convert JSON data structures to XML format with customizable root elements and attributes',
    icon: 'ArrowsRightLeftIcon',
    iconColor: 'bg-gradient-to-br from-purple-600 to-purple-500',
    formats: ['JSON', 'XML'],
    isNew: true,
    href: '/individual-tool-pages',
    category: 'developer'
  },
  {
    id: 'yaml-to-json',
    name: 'YAML to JSON Converter',
    description: 'Transform YAML configuration files to JSON format for API integration and data exchange',
    icon: 'ArrowPathIcon',
    iconColor: 'bg-gradient-to-br from-purple-600 to-purple-500',
    formats: ['YAML', 'JSON'],
    href: '/individual-tool-pages',
    category: 'developer'
  },
  {
    id: 'sql-formatter',
    name: 'SQL Formatter',
    description: 'Format and beautify SQL queries with proper indentation and keyword highlighting',
    icon: 'CircleStackIcon',
    iconColor: 'bg-gradient-to-br from-purple-600 to-purple-500',
    formats: ['SQL'],
    href: '/individual-tool-pages',
    category: 'developer'
  },
  {
    id: 'regex-tester',
    name: 'Regex Tester',
    description: 'Test and debug regular expressions with real-time matching and explanation of patterns',
    icon: 'MagnifyingGlassIcon',
    iconColor: 'bg-gradient-to-br from-purple-600 to-purple-500',
    formats: ['TXT'],
    isPopular: true,
    href: '/individual-tool-pages',
    category: 'developer'
  }];


  const comparisonData = {
    image: [
    {
      name: 'JPG to PNG',
      inputFormats: ['JPG', 'JPEG'],
      outputFormats: ['PNG', 'WebP'],
      batchSupport: true,
      maxFileSize: '50 MB',
      speed: 'Very Fast' as const
    },
    {
      name: 'Image Compressor',
      inputFormats: ['JPG', 'PNG', 'WebP'],
      outputFormats: ['JPG', 'PNG', 'WebP'],
      batchSupport: true,
      maxFileSize: '100 MB',
      speed: 'Ultra Fast' as const
    },
    {
      name: 'WebP Converter',
      inputFormats: ['JPG', 'PNG', 'GIF'],
      outputFormats: ['WebP'],
      batchSupport: true,
      maxFileSize: '75 MB',
      speed: 'Very Fast' as const
    },
    {
      name: 'Image Resizer',
      inputFormats: ['JPG', 'PNG', 'WebP', 'GIF'],
      outputFormats: ['JPG', 'PNG', 'WebP'],
      batchSupport: true,
      maxFileSize: '50 MB',
      speed: 'Fast' as const
    }],

    pdf: [
    {
      name: 'PDF Merger',
      inputFormats: ['PDF'],
      outputFormats: ['PDF'],
      batchSupport: true,
      maxFileSize: '200 MB',
      speed: 'Fast' as const
    },
    {
      name: 'PDF Compressor',
      inputFormats: ['PDF'],
      outputFormats: ['PDF'],
      batchSupport: true,
      maxFileSize: '150 MB',
      speed: 'Very Fast' as const
    },
    {
      name: 'PDF to Word',
      inputFormats: ['PDF'],
      outputFormats: ['DOCX', 'DOC'],
      batchSupport: true,
      maxFileSize: '100 MB',
      speed: 'Fast' as const
    },
    {
      name: 'PDF to Image',
      inputFormats: ['PDF'],
      outputFormats: ['JPG', 'PNG', 'WebP'],
      batchSupport: true,
      maxFileSize: '100 MB',
      speed: 'Very Fast' as const
    }],

    document: [
    {
      name: 'Word to PDF',
      inputFormats: ['DOCX', 'DOC'],
      outputFormats: ['PDF'],
      batchSupport: true,
      maxFileSize: '50 MB',
      speed: 'Very Fast' as const
    },
    {
      name: 'Excel to PDF',
      inputFormats: ['XLSX', 'XLS'],
      outputFormats: ['PDF'],
      batchSupport: true,
      maxFileSize: '50 MB',
      speed: 'Fast' as const
    },
    {
      name: 'CSV to Excel',
      inputFormats: ['CSV'],
      outputFormats: ['XLSX', 'XLS'],
      batchSupport: true,
      maxFileSize: '25 MB',
      speed: 'Ultra Fast' as const
    },
    {
      name: 'Markdown to HTML',
      inputFormats: ['MD'],
      outputFormats: ['HTML'],
      batchSupport: true,
      maxFileSize: '10 MB',
      speed: 'Ultra Fast' as const
    }],

    utility: [
    {
      name: 'QR Code Generator',
      inputFormats: ['Text', 'URL'],
      outputFormats: ['PNG', 'SVG', 'PDF'],
      batchSupport: true,
      maxFileSize: '1 MB',
      speed: 'Ultra Fast' as const
    },
    {
      name: 'Password Generator',
      inputFormats: ['Config'],
      outputFormats: ['TXT'],
      batchSupport: true,
      maxFileSize: 'N/A',
      speed: 'Ultra Fast' as const
    },
    {
      name: 'Hash Generator',
      inputFormats: ['Text', 'File'],
      outputFormats: ['TXT'],
      batchSupport: true,
      maxFileSize: '500 MB',
      speed: 'Very Fast' as const
    },
    {
      name: 'Base64 Encoder',
      inputFormats: ['Text', 'Binary'],
      outputFormats: ['TXT'],
      batchSupport: true,
      maxFileSize: '100 MB',
      speed: 'Ultra Fast' as const
    }],

    developer: [
    {
      name: 'JSON Formatter',
      inputFormats: ['JSON'],
      outputFormats: ['JSON'],
      batchSupport: true,
      maxFileSize: '50 MB',
      speed: 'Ultra Fast' as const
    },
    {
      name: 'JSON to XML',
      inputFormats: ['JSON'],
      outputFormats: ['XML'],
      batchSupport: true,
      maxFileSize: '50 MB',
      speed: 'Very Fast' as const
    },
    {
      name: 'YAML to JSON',
      inputFormats: ['YAML'],
      outputFormats: ['JSON'],
      batchSupport: true,
      maxFileSize: '25 MB',
      speed: 'Very Fast' as const
    },
    {
      name: 'Regex Tester',
      inputFormats: ['Text'],
      outputFormats: ['TXT'],
      batchSupport: false,
      maxFileSize: '10 MB',
      speed: 'Ultra Fast' as const
    }]

  };

  const resources = [
  {
    title: 'Complete Guide to Image Optimization',
    description: 'Learn advanced techniques for reducing image file sizes while maintaining visual quality. Covers compression algorithms, format selection, and best practices for web performance.',
    image: "https://images.unsplash.com/photo-1578925403241-bc359c369a9a",
    alt: 'Professional photographer adjusting camera settings with laptop showing image editing software in modern studio',
    category: 'Image Tools',
    readTime: '8 min read',
    href: '/knowledge-center'
  },
  {
    title: 'PDF Manipulation Best Practices',
    description: 'Master PDF operations including merging, splitting, and compression. Understand document structure, metadata handling, and maintaining file integrity during conversions.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_126b913fd-1765192151648.png",
    alt: 'Business professional reviewing PDF documents on tablet with printed papers and coffee on wooden desk',
    category: 'PDF Tools',
    readTime: '10 min read',
    href: '/knowledge-center'
  },
  {
    title: 'Understanding File Formats',
    description: 'Comprehensive overview of common file formats, their use cases, and conversion considerations. Make informed decisions about format selection for your projects.',
    image: "https://images.unsplash.com/photo-1627399270231-7d36245355a9",
    alt: 'Digital file icons and format symbols displayed on computer screen with code editor in background',
    category: 'Guides',
    readTime: '12 min read',
    href: '/knowledge-center'
  }];


  const stats = [
  {
    label: 'Total Conversions',
    value: '2.4M+',
    icon: 'ArrowPathIcon',
    color: 'bg-secondary',
    trend: '+12%'
  },
  {
    label: 'Active Tools',
    value: '54',
    icon: 'WrenchScrewdriverIcon',
    color: 'bg-accent',
    trend: '+3'
  },
  {
    label: 'Files Processed',
    value: '8.7M+',
    icon: 'DocumentIcon',
    color: 'bg-warning',
    trend: '+18%'
  },
  {
    label: 'Happy Users',
    value: '125K+',
    icon: 'UserGroupIcon',
    color: 'bg-primary',
    trend: '+24%'
  }];


  // Generate schema markup for category page
  const categoryUrl = 'https://convertfreely.com/categories';
  const categoryTools = tools.map(tool => ({
    name: tool.name,
    url: `https://convertfreely.com${tool.href}`,
  }));

  const collectionSchema = generateCollectionPageSchema(
    'File Conversion Tool Categories',
    'Browse our complete collection of free online file conversion tools organized by category. PDF, Image, Document, Developer, and Utility tools.',
    categoryUrl,
    categoryTools
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://convertfreely.com' },
    { name: 'Categories', url: categoryUrl },
  ]);

  return (
    <>
      {/* JSON-LD Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderSchemaScript(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderSchemaScript(breadcrumbSchema) }}
      />
      <Header />
      <main className="pt-16">
        <CategoryPageInteractive
          categories={categories}
          tools={tools}
          comparisonData={comparisonData}
          resources={resources}
          stats={stats} />

      </main>
    </>
  );

}