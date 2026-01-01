import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ToolHero from './components/ToolHero';
import ConversionStats from './components/ConversionStats';
import FileUploadZone from './components/FileUploadZone';
import ConversionSteps from './components/ConversionSteps';
import FormatSpecifications from './components/FormatSpecifications';
import PrivacyAssurance from './components/PrivacyAssurance';
import RelatedTools from './components/RelatedTools';
import FAQSection from './components/FAQSection';
import NewsletterSignup from './components/NewsletterSignup';
import Footer from './components/Footer';
import { generateSoftwareApplicationSchema, generateProductSchema, generateBreadcrumbSchema, renderSchemaScript } from '@/utils/schema-markup';

export const metadata: Metadata = {
  title: 'PNG to JPG Converter - ConvertFreely',
  description: 'Convert PNG images to JPG format instantly with our free online tool. Fast, secure, and easy-to-use image converter with batch processing support.',
  openGraph: {
    title: 'PNG to JPG Converter - ConvertFreely',
    description: 'Convert PNG images to JPG format instantly with our free online tool.',
    images: ['/assets/images/thumbnails/png-to-jpg.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PNG to JPG Converter - ConvertFreely',
    description: 'Convert PNG images to JPG format instantly with our free online tool.',
    images: ['/assets/images/thumbnails/png-to-jpg.jpg'],
  },
};

export default function IndividualToolPage() {
  const toolData = {
    name: 'PNG to JPG Converter',
    description: 'Transform your PNG images to JPG format with zero quality loss. Perfect for reducing file sizes while maintaining visual quality. Supports batch conversion and advanced compression settings.',
    category: 'Image Tools',
    categoryColor: '#007BFF',
    isNew: true,
  };

  // Schema markup data
  const toolUrl = 'https://convertfreely.com/tools/png-to-jpg';
  const rating = {
    ratingValue: 4.9,
    ratingCount: 8547,
    bestRating: 5,
    worstRating: 1,
  };

  const reviews = [
    {
      author: 'Emily Rodriguez',
      datePublished: '2024-12-20',
      reviewBody: 'Best PNG to JPG converter I\'ve used! Fast, reliable, and maintains excellent image quality.',
      reviewRating: {
        ratingValue: 5,
        bestRating: 5,
      },
    },
    {
      author: 'David Kim',
      datePublished: '2024-12-18',
      reviewBody: 'Perfect for batch conversions. Saved me hours of work converting product images for my website.',
      reviewRating: {
        ratingValue: 5,
        bestRating: 5,
      },
    },
  ];

  // Generate schema markup
  const softwareSchema = generateSoftwareApplicationSchema(
    toolData.name,
    toolData.description,
    toolUrl,
    'MultimediaApplication',
    rating,
    reviews
  );

  const productSchema = generateProductSchema(
    toolData.name,
    toolData.description,
    'https://convertfreely.com/assets/images/thumbnails/png-to-jpg.jpg',
    rating,
    reviews
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://convertfreely.com' },
    { name: 'Image Tools', url: 'https://convertfreely.com/category/image' },
    { name: 'PNG to JPG Converter', url: toolUrl },
  ]);

  const stats = [
    {
      icon: 'ClockIcon',
      label: 'Conversions Today',
      value: '12,847',
      color: '#007BFF',
    },
    {
      icon: 'BoltIcon',
      label: 'Avg. Speed',
      value: '2.3s',
      color: '#28A745',
    },
    {
      icon: 'StarIcon',
      label: 'User Rating',
      value: '4.9/5',
      color: '#FD7E14',
    },
    {
      icon: 'DocumentIcon',
      label: 'Max File Size',
      value: '50MB',
      color: '#DC3545',
    },
  ];

  const conversionSteps = [
    {
      number: 1,
      title: 'Upload Your PNG Files',
      description: 'Click the upload button or drag and drop your PNG images into the conversion area. You can upload multiple files at once for batch processing.',
      icon: 'ArrowUpTrayIcon',
    },
    {
      number: 2,
      title: 'Configure Settings (Optional)',
      description: 'Adjust quality settings, compression level, and output dimensions if needed. Our smart defaults work great for most use cases.',
      icon: 'Cog6ToothIcon',
    },
    {
      number: 3,
      title: 'Convert & Download',
      description: 'Click the convert button and wait a few seconds. Your converted JPG files will be ready for instant download with no quality loss.',
      icon: 'ArrowDownTrayIcon',
    },
  ];

  const formatSpecs = {
    inputFormats: {
      title: 'Supported Input Formats',
      items: [
        'PNG (Portable Network Graphics)',
        'PNG-8 (8-bit color)',
        'PNG-24 (24-bit color)',
        'PNG-32 (with alpha channel)',
        'Transparent PNG images',
      ],
    },
    outputFormats: {
      title: 'Available Output Formats',
      items: [
        'JPG/JPEG (Standard)',
        'Progressive JPEG',
        'High-quality JPEG (90-100%)',
        'Optimized JPEG for web',
        'Custom quality settings',
      ],
    },
    limitations: [
      'Maximum file size: 50MB per file',
      'Batch processing: Up to 20 files simultaneously',
      'Recommended dimensions: Up to 10,000 x 10,000 pixels',
      'Transparent backgrounds will be converted to white',
      'Processing time varies based on file size and complexity',
    ],
  };

  const privacyFeatures = [
    {
      icon: 'LockClosedIcon',
      title: 'Client-Side Processing',
      description: 'All conversions happen directly in your browser. Your files never leave your device.',
    },
    {
      icon: 'TrashIcon',
      title: 'Auto-Delete',
      description: 'Temporary files are automatically deleted from your browser cache after download.',
    },
    {
      icon: 'ShieldCheckIcon',
      title: 'No Registration Required',
      description: 'Use all features without creating an account. Your privacy is our priority.',
    },
    {
      icon: 'EyeSlashIcon',
      title: 'Zero Data Collection',
      description: 'We do not track, store, or analyze your files or conversion activities.',
    },
  ];

  const relatedTools = [
    {
      name: 'JPG to PNG Converter',
      description: 'Convert JPG images to PNG format with transparency support',
      icon: 'PhotoIcon',
      category: 'Image Tools',
      categoryColor: '#007BFF',
      href: '/individual-tool-pages',
    },
    {
      name: 'Image Compressor',
      description: 'Reduce image file sizes without losing quality',
      icon: 'ArrowsPointingInIcon',
      category: 'Image Tools',
      categoryColor: '#007BFF',
      href: '/individual-tool-pages',
    },
    {
      name: 'Image Resizer',
      description: 'Resize images to custom dimensions or percentages',
      icon: 'ArrowsRightLeftIcon',
      category: 'Image Tools',
      categoryColor: '#007BFF',
      href: '/individual-tool-pages',
    },
    {
      name: 'PDF to Image',
      description: 'Convert PDF pages to high-quality images',
      icon: 'DocumentTextIcon',
      category: 'PDF Tools',
      categoryColor: '#28A745',
      href: '/individual-tool-pages',
    },
    {
      name: 'WebP Converter',
      description: 'Convert images to modern WebP format for better compression',
      icon: 'GlobeAltIcon',
      category: 'Image Tools',
      categoryColor: '#007BFF',
      href: '/individual-tool-pages',
    },
    {
      name: 'Batch Image Converter',
      description: 'Convert multiple images at once with advanced options',
      icon: 'RectangleStackIcon',
      category: 'Image Tools',
      categoryColor: '#007BFF',
      href: '/batch-processing-center',
    },
  ];

  const faqs = [
    {
      question: 'Is the PNG to JPG conversion really free?',
      answer: 'Yes, absolutely! ConvertFreely offers completely free PNG to JPG conversion with no hidden costs, subscriptions, or limitations. You can convert as many files as you need without any charges.',
    },
    {
      question: 'Will converting PNG to JPG reduce image quality?',
      answer: 'JPG uses lossy compression, so there will be some quality loss compared to PNG. However, our converter uses smart algorithms to minimize quality loss. You can adjust the quality settings to find the perfect balance between file size and visual quality.',
    },
    {
      question: 'What happens to transparent backgrounds in PNG files?',
      answer: 'JPG format does not support transparency. When you convert a PNG with a transparent background to JPG, the transparent areas will be replaced with a white background. If you need to preserve transparency, consider using PNG or WebP format instead.',
    },
    {
      question: 'Can I convert multiple PNG files at once?',
      answer: 'Yes! Our tool supports batch conversion. You can upload up to 20 PNG files simultaneously and convert them all to JPG in one go. This saves time when working with multiple images.',
    },
    {
      question: 'How long does the conversion process take?',
      answer: 'Conversion speed depends on file size and your device performance. Most conversions complete in 2-5 seconds per file. Since processing happens in your browser, faster devices will see quicker conversion times.',
    },
    {
      question: 'Are my files safe during conversion?',
      answer: 'Absolutely! All conversions happen directly in your browser using client-side processing. Your files never get uploaded to our servers, ensuring complete privacy and security. Files are automatically deleted from your browser cache after download.',
    },
    {
      question: 'What is the maximum file size I can convert?',
      answer: 'You can convert PNG files up to 50MB in size. For larger files, we recommend using our batch processing center or compressing the PNG file first before conversion.',
    },
    {
      question: 'Do I need to create an account to use this tool?',
      answer: 'No account required! You can use all features of our PNG to JPG converter without registration. Simply upload your files and start converting immediately.',
    },
  ];

  return (
    <>
      {/* JSON-LD Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderSchemaScript(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderSchemaScript(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderSchemaScript(breadcrumbSchema) }}
      />
      <div className="min-h-screen bg-gray-50">
        <Header className="mb-16" />
        
        <main className="pt-16">
          <ToolHero
            toolName={toolData.name}
            description={toolData.description}
            category={toolData.category}
            categoryColor={toolData.categoryColor}
            isNew={toolData.isNew}
          />

          <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
            <ConversionStats stats={stats} />

            <FileUploadZone
              acceptedFormats={['.png']}
              maxFileSize="50MB"
            />

            <div className="grid lg:grid-cols-2 gap-8">
              <ConversionSteps steps={conversionSteps} />
              <FormatSpecifications
                inputFormats={formatSpecs.inputFormats}
                outputFormats={formatSpecs.outputFormats}
                limitations={formatSpecs.limitations}
              />
            </div>

            <PrivacyAssurance features={privacyFeatures} />

            <RelatedTools tools={relatedTools} />

            <FAQSection faqs={faqs} />

            <NewsletterSignup />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}