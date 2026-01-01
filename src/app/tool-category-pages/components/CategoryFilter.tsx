'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface CategoryFilterProps {
  categories: Array<{
    id: string;
    name: string;
    icon: string;
    color: string;
    count: number;
  }>;
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

const CategoryFilter = ({ categories, activeCategory, onCategoryChange }: CategoryFilterProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-6">
      <div className="relative">
        <Icon 
          name="MagnifyingGlassIcon" 
          size={20} 
          variant="outline" 
          className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
        />
        <input
          type="text"
          placeholder="Search tools by name or format..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-lg text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => onCategoryChange('all')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-smooth ${
            activeCategory === 'all' ?'bg-primary text-primary-foreground shadow-md' :'bg-card text-text-primary border border-border hover:border-primary hover:text-primary'
          }`}
        >
          <Icon name="Squares2X2Icon" size={20} variant={activeCategory === 'all' ? 'solid' : 'outline'} />
          <span>All Tools</span>
        </button>
        
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-smooth ${
              activeCategory === category.id
                ? `${category.color} text-white shadow-md`
                : 'bg-card text-text-primary border border-border hover:border-primary hover:text-primary'
            }`}
          >
            <Icon 
              name={category.icon as any} 
              size={20} 
              variant={activeCategory === category.id ? 'solid' : 'outline'} 
            />
            <span>{category.name}</span>
            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
              activeCategory === category.id
                ? 'bg-white/20' :'bg-muted'
            }`}>
              {category.count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;