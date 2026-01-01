'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface FeaturedTool {
  id: string;
  name: string;
  description: string;
  icon: string;
  route: string;
  gradient: string;
}

interface FeaturedCarouselProps {
  className?: string;
}

const FeaturedCarousel = ({ className = '' }: FeaturedCarouselProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const featuredTools: FeaturedTool[] = [
    {
      id: '1',
      name: 'PDF to Word Converter',
      description: 'Convert PDF documents to editable Word files with perfect formatting preservation',
      icon: 'DocumentTextIcon',
      route: '/individual-tool-pages',
      gradient: 'from-[#28A745] to-[#20c997]',
    },
    {
      id: '2',
      name: 'Image Compressor',
      description: 'Reduce image file sizes by up to 80% without losing quality',
      icon: 'PhotoIcon',
      route: '/individual-tool-pages',
      gradient: 'from-[#007BFF] to-[#0056b3]',
    },
    {
      id: '3',
      name: 'Batch File Converter',
      description: 'Process multiple files simultaneously with our powerful batch conversion tool',
      icon: 'RectangleStackIcon',
      route: '/batch-processing-center',
      gradient: 'from-[#FD7E14] to-[#e8590c]',
    },
  ];

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? featuredTools.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === featuredTools.length - 1 ? 0 : prev + 1));
  };

  if (!isHydrated) {
    return (
      <section className={`py-16 px-6 bg-muted ${className}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary mb-4">
              Featured Tools
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Most popular converters trusted by professionals worldwide
            </p>
          </div>
          <div className="relative">
            <div className={`bg-gradient-to-br ${featuredTools[0].gradient} rounded-2xl shadow-modal p-8 md:p-12 text-white`}>
              <div className="flex items-start gap-6 mb-6">
                <div className="flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex-shrink-0">
                  <Icon name={featuredTools[0].icon as any} size={32} variant="outline" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-heading font-bold mb-3">
                    {featuredTools[0].name}
                  </h3>
                  <p className="text-lg opacity-90 mb-6">
                    {featuredTools[0].description}
                  </p>
                  <button className="flex items-center gap-2 px-6 py-3 bg-white text-text-primary rounded-lg font-semibold transition-smooth hover:shadow-card" disabled>
                    <span>Try Now</span>
                    <Icon name="ArrowRightIcon" size={20} variant="outline" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-16 px-6 bg-muted ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary mb-4">
            Featured Tools
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Most popular converters trusted by professionals worldwide
          </p>
        </div>
        <div className="relative">
          <div className={`bg-gradient-to-br ${featuredTools[currentIndex].gradient} rounded-2xl shadow-modal p-8 md:p-12 text-white`}>
            <div className="flex items-start gap-6 mb-6">
              <div className="flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex-shrink-0">
                <Icon name={featuredTools[currentIndex].icon as any} size={32} variant="outline" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-heading font-bold mb-3">
                  {featuredTools[currentIndex].name}
                </h3>
                <p className="text-lg opacity-90 mb-6">
                  {featuredTools[currentIndex].description}
                </p>
                <Link
                  href={featuredTools[currentIndex].route}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-text-primary rounded-lg font-semibold transition-smooth hover:shadow-card hover:scale-105"
                >
                  <span>Try Now</span>
                  <Icon name="ArrowRightIcon" size={20} variant="outline" />
                </Link>
              </div>
            </div>
          </div>
          <button
            onClick={handlePrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-card transition-smooth hover:shadow-card-hover hover:scale-110"
            aria-label="Previous tool"
          >
            <Icon name="ChevronLeftIcon" size={24} variant="outline" className="text-text-primary" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-card transition-smooth hover:shadow-card-hover hover:scale-110"
            aria-label="Next tool"
          >
            <Icon name="ChevronRightIcon" size={24} variant="outline" className="text-text-primary" />
          </button>
          <div className="flex justify-center gap-2 mt-6">
            {featuredTools.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-smooth ${
                  index === currentIndex ? 'bg-white w-8' : 'bg-white/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCarousel;