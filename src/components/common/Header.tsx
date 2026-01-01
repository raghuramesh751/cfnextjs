'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface HeaderProps {
  className?: string;
}

const Header = ({ className = '' }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { label: 'Home', href: '/homepage', icon: 'HomeIcon' },
    { label: 'Tool Categories', href: '/tool-category-pages', icon: 'FolderIcon' },
    { label: 'Individual Tools', href: '/individual-tool-pages', icon: 'WrenchIcon' },
    { label: 'Batch Processing', href: '/batch-processing-center', icon: 'RectangleStackIcon' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-card shadow-md ${className}`}>
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-6">
          <Link 
            href="/homepage" 
            className="flex items-center gap-3 transition-smooth hover:opacity-80"
          >
            <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
              <svg 
                viewBox="0 0 24 24" 
                fill="none" 
                className="w-6 h-6"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  d="M12 2L2 7L12 12L22 7L12 2Z" 
                  fill="white" 
                  fillOpacity="0.9"
                />
                <path 
                  d="M2 17L12 22L22 17" 
                  stroke="white" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
                <path 
                  d="M2 12L12 17L22 12" 
                  stroke="white" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-heading font-bold text-text-primary leading-none">
                ConvertFreely
              </span>
              <span className="text-xs text-text-secondary leading-none mt-0.5">
                Professional Tools, Zero Cost
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-text-primary font-medium transition-smooth hover:bg-muted hover:text-primary"
              >
                <Icon name={item.icon as any} size={20} variant="outline" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-text-primary font-medium transition-smooth hover:bg-muted">
              <Icon name="MagnifyingGlassIcon" size={20} variant="outline" />
              <span>Search Tools</span>
            </button>
            <Link
              href="/batch-processing-center"
              className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-heading font-semibold transition-smooth hover:shadow-primary-hover hover:scale-105"
            >
              <Icon name="ArrowUpTrayIcon" size={20} variant="outline" />
              <span>Start Converting</span>
            </Link>
          </div>

          <button
            onClick={toggleMobileMenu}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-text-primary transition-smooth hover:bg-muted"
            aria-label="Toggle mobile menu"
          >
            <Icon 
              name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'} 
              size={24} 
              variant="outline" 
            />
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-card border-t border-border">
            <nav className="flex flex-col py-4 px-6 gap-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-text-primary font-medium transition-smooth hover:bg-muted hover:text-primary"
                >
                  <Icon name={item.icon as any} size={20} variant="outline" />
                  <span>{item.label}</span>
                </Link>
              ))}
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border">
                <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-text-primary font-medium transition-smooth hover:bg-muted">
                  <Icon name="MagnifyingGlassIcon" size={20} variant="outline" />
                  <span>Search Tools</span>
                </button>
                <Link
                  href="/batch-processing-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-heading font-semibold transition-smooth hover:shadow-primary-hover"
                >
                  <Icon name="ArrowUpTrayIcon" size={20} variant="outline" />
                  <span>Start Converting</span>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;