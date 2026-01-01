'use client';

import { useState, useEffect } from 'react';
import CategoryHero from './CategoryHero';
import CategoryFilter from './CategoryFilter';
import ToolCard from './ToolCard';
import ComparisonTable from './ComparisonTable';
import RelatedResources from './RelatedResources';
import UsageStats from './UsageStats';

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

interface CategoryPageInteractiveProps {
  categories: Category[];
  tools: Tool[];
  comparisonData: any;
  resources: any[];
  stats: any[];
}

const CategoryPageInteractive = ({ 
  categories, 
  tools, 
  comparisonData,
  resources,
  stats 
}: CategoryPageInteractiveProps) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const filteredTools = isHydrated && activeCategory !== 'all' 
    ? tools.filter(tool => tool.category === activeCategory)
    : tools;

  const activeCategoryData = categories.find(cat => cat.id === activeCategory) || {
    title: 'All Tools',
    description: 'Browse our complete collection of professional file conversion and optimization tools. Transform, compress, and enhance your files with enterprise-grade quality.',
    icon: 'Squares2X2Icon',
    color: 'bg-gradient-to-br from-primary to-primary/80',
    count: tools.length
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="w-full px-6 py-8 space-y-8">
          <CategoryHero
            title={activeCategoryData.title}
            description={activeCategoryData.description}
            icon={activeCategoryData.icon}
            color={activeCategoryData.color}
            toolCount={activeCategoryData.count}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.slice(0, 6).map((tool) => (
              <ToolCard key={tool.id} {...tool} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="w-full px-6 py-8 space-y-8">
        <CategoryHero
          title={activeCategoryData.title}
          description={activeCategoryData.description}
          icon={activeCategoryData.icon}
          color={activeCategoryData.color}
          toolCount={filteredTools.length}
        />

        <UsageStats stats={stats} />

        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} {...tool} />
          ))}
        </div>

        {activeCategory !== 'all' && (
          <ComparisonTable
            categoryName={activeCategoryData.title}
            tools={comparisonData[activeCategory] || []}
          />
        )}

        <RelatedResources resources={resources} />
      </div>
    </div>
  );
};

export default CategoryPageInteractive;