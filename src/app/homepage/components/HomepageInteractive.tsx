'use client';

import { useState, useEffect } from 'react';
import HeroSection from './HeroSection';
import StatsSection from './StatsSection';
import FilterTabs from './FilterTabs';
import ToolsGrid from './ToolsGrid';
import FeaturedCarousel from './FeaturedCarousel';
import TrustBadges from './TrustBadges';
import QuickAccessButtons from './QuickAccessButtons';
import TestimonialsSection from './TestimonialsSection';
import CTASection from './CTASection';
import Footer from './Footer';

interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  isNew?: boolean;
  isPremium?: boolean;
  route: string;
}

const HomepageInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const tools: Tool[] = [
    {
      id: '1',
      name: 'PDF to Word',
      description: 'Convert PDF documents to editable Word files with perfect formatting',
      category: 'pdf',
      icon: 'DocumentTextIcon',
      isNew: true,
      route: '/individual-tool-pages',
    },
    {
      id: '2',
      name: 'Image Compressor',
      description: 'Reduce image file sizes by up to 80% without quality loss',
      category: 'image',
      icon: 'PhotoIcon',
      route: '/individual-tool-pages',
    },
    {
      id: '3',
      name: 'Merge PDF',
      description: 'Combine multiple PDF files into a single document',
      category: 'pdf',
      icon: 'DocumentDuplicateIcon',
      route: '/individual-tool-pages',
    },
    {
      id: '4',
      name: 'Image Resizer',
      description: 'Resize images to any dimension while maintaining quality',
      category: 'image',
      icon: 'ArrowsPointingOutIcon',
      route: '/individual-tool-pages',
    },
    {
      id: '5',
      name: 'Word to PDF',
      description: 'Convert Word documents to PDF format instantly',
      category: 'document',
      icon: 'DocumentIcon',
      route: '/individual-tool-pages',
    },
    {
      id: '6',
      name: 'Split PDF',
      description: 'Extract pages from PDF files or split into multiple documents',
      category: 'pdf',
      icon: 'ScissorsIcon',
      route: '/individual-tool-pages',
    },
    {
      id: '7',
      name: 'Image Converter',
      description: 'Convert images between JPG, PNG, WebP, and other formats',
      category: 'image',
      icon: 'ArrowsRightLeftIcon',
      isNew: true,
      route: '/individual-tool-pages',
    },
    {
      id: '8',
      name: 'PDF Compressor',
      description: 'Reduce PDF file size while maintaining document quality',
      category: 'pdf',
      icon: 'ArrowDownTrayIcon',
      route: '/individual-tool-pages',
    },
    {
      id: '9',
      name: 'Excel to PDF',
      description: 'Convert Excel spreadsheets to PDF documents',
      category: 'document',
      icon: 'TableCellsIcon',
      route: '/individual-tool-pages',
    },
    {
      id: '10',
      name: 'Image Cropper',
      description: 'Crop images to specific dimensions or aspect ratios',
      category: 'image',
      icon: 'CropIcon',
      route: '/individual-tool-pages',
    },
    {
      id: '11',
      name: 'PDF Editor',
      description: 'Add text, images, and annotations to PDF files',
      category: 'pdf',
      icon: 'PencilSquareIcon',
      route: '/individual-tool-pages',
    },
    {
      id: '12',
      name: 'Background Remover',
      description: 'Remove backgrounds from images automatically',
      category: 'image',
      icon: 'SparklesIcon',
      isNew: true,
      route: '/individual-tool-pages',
    },
  ];

  const handleSearchClick = () => {
    const toolsSection = document.getElementById('tools-section');
    if (toolsSection) {
      toolsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <HeroSection onSearchClick={handleSearchClick} />
        <StatsSection />
        <FeaturedCarousel />
        <QuickAccessButtons />
        <section id="tools-section" className="py-16 px-6 bg-background">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary mb-4">
                All Tools
              </h2>
              <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-8">
                Browse our complete collection of professional file conversion tools
              </p>
              <FilterTabs activeCategory={activeCategory} onCategoryChange={handleCategoryChange} />
            </div>
            <ToolsGrid tools={tools} activeCategory={activeCategory} />
          </div>
        </section>
        <TrustBadges />
        <TestimonialsSection />
        <CTASection />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <HeroSection onSearchClick={handleSearchClick} />
      <StatsSection />
      <FeaturedCarousel />
      <QuickAccessButtons />
      <section id="tools-section" className="py-16 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary mb-4">
              All Tools
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-8">
              Browse our complete collection of professional file conversion tools
            </p>
            <FilterTabs activeCategory={activeCategory} onCategoryChange={handleCategoryChange} />
          </div>
          <ToolsGrid tools={tools} activeCategory={activeCategory} />
        </div>
      </section>
      <TrustBadges />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default HomepageInteractive;