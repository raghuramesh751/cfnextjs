'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface HeroSectionProps {
  onSearchClick: () => void;
}

const HeroSection = ({ onSearchClick }: HeroSectionProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-card rounded-full shadow-card mb-6">
              <span className="w-2 h-2 bg-success rounded-full animate-pulse"></span>
              <span className="text-sm font-medium text-text-primary">Processing Files</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-text-primary mb-6 leading-tight">
              Professional Tools,<br />Zero Cost
            </h1>
            <p className="text-xl md:text-2xl text-text-secondary mb-8 leading-relaxed">
              Convert, compress, and optimize your files with enterprise-grade tools. No signup required, complete privacy guaranteed.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-heading font-semibold text-lg transition-smooth hover:shadow-primary-hover hover:scale-105">
                <Icon name="ArrowUpTrayIcon" size={24} variant="outline" />
                <span>Start Converting Now</span>
              </button>
              <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-card text-text-primary rounded-lg font-heading font-semibold text-lg shadow-card transition-smooth hover:shadow-card-hover hover:scale-105">
                <Icon name="PlayIcon" size={24} variant="solid" />
                <span>Watch Demo</span>
              </button>
            </div>
            <div className="relative max-w-3xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl"></div>
              <div className="relative bg-card rounded-2xl shadow-modal p-4">
                <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                  <Icon name="MagnifyingGlassIcon" size={24} variant="outline" className="text-text-secondary" />
                  <input
                    type="text"
                    placeholder="Search for tools... (e.g., PDF to Word, Image Compressor)"
                    className="flex-1 bg-transparent text-text-primary placeholder:text-text-secondary outline-none text-lg"
                    disabled
                  />
                  <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium transition-smooth hover:shadow-primary-hover">
                    Search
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
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-card rounded-full shadow-card mb-6">
            <span className="w-2 h-2 bg-success rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-text-primary">Processing Files</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-text-primary mb-6 leading-tight">
            Professional Tools,<br />Zero Cost
          </h1>
          <p className="text-xl md:text-2xl text-text-secondary mb-8 leading-relaxed">
            Convert, compress, and optimize your files with enterprise-grade tools. No signup required, complete privacy guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button 
              onClick={onSearchClick}
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-heading font-semibold text-lg transition-smooth hover:shadow-primary-hover hover:scale-105"
            >
              <Icon name="ArrowUpTrayIcon" size={24} variant="outline" />
              <span>Start Converting Now</span>
            </button>
            <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-card text-text-primary rounded-lg font-heading font-semibold text-lg shadow-card transition-smooth hover:shadow-card-hover hover:scale-105">
              <Icon name="PlayIcon" size={24} variant="solid" />
              <span>Watch Demo</span>
            </button>
          </div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl"></div>
            <div className="relative bg-card rounded-2xl shadow-modal p-4">
              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <Icon name="MagnifyingGlassIcon" size={24} variant="outline" className="text-text-secondary" />
                <input
                  type="text"
                  placeholder="Search for tools... (e.g., PDF to Word, Image Compressor)"
                  className="flex-1 bg-transparent text-text-primary placeholder:text-text-secondary outline-none text-lg"
                />
                <button 
                  onClick={onSearchClick}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium transition-smooth hover:shadow-primary-hover"
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;