'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FilterTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

interface Category {
  id: string;
  label: string;
  icon: string;
  color: string;
}

const FilterTabs = ({ activeCategory, onCategoryChange }: FilterTabsProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const categories: Category[] = [
    { id: 'all', label: 'All Tools', icon: 'Squares2X2Icon', color: 'text-text-primary' },
    { id: 'image', label: 'Image Tools', icon: 'PhotoIcon', color: 'text-[#007BFF]' },
    { id: 'pdf', label: 'PDF Tools', icon: 'DocumentTextIcon', color: 'text-[#28A745]' },
    { id: 'document', label: 'Document Tools', icon: 'DocumentIcon', color: 'text-[#FD7E14]' },
    { id: 'utility', label: 'Utility Tools', icon: 'WrenchScrewdriverIcon', color: 'text-[#6C757D]' },
  ];

  if (!isHydrated) {
    return (
      <div className="flex flex-wrap gap-3 justify-center">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-smooth ${
              activeCategory === category.id
                ? 'bg-primary text-primary-foreground shadow-card'
                : 'bg-card text-text-primary hover:bg-muted'
            }`}
            disabled
          >
            <Icon name={category.icon as any} size={20} variant="outline" />
            <span>{category.label}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-smooth ${
            activeCategory === category.id
              ? 'bg-primary text-primary-foreground shadow-card'
              : 'bg-card text-text-primary hover:bg-muted hover:shadow-card'
          }`}
        >
          <Icon name={category.icon as any} size={20} variant="outline" />
          <span>{category.label}</span>
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;