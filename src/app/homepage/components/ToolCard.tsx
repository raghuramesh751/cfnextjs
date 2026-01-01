'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface ToolCardProps {
  tool: {
    id: string;
    name: string;
    description: string;
    category: string;
    icon: string;
    isNew?: boolean;
    isPremium?: boolean;
    route: string;
  };
}

const ToolCard = ({ tool }: ToolCardProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const getCategoryColor = (category: string): string => {
    const colors: Record<string, string> = {
      image: 'bg-[#007BFF]',
      pdf: 'bg-[#28A745]',
      document: 'bg-[#FD7E14]',
      utility: 'bg-[#6C757D]',
    };
    return colors[category] || 'bg-primary';
  };

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-xl shadow-card p-6 transition-smooth hover:shadow-card-hover">
        <div className="flex items-start gap-4 mb-4">
          <div className={`flex items-center justify-center w-12 h-12 ${getCategoryColor(tool.category)} rounded-lg flex-shrink-0`}>
            <Icon name={tool.icon as any} size={24} variant="outline" className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-heading font-bold text-text-primary truncate">
                {tool.name}
              </h3>
              {tool.isNew && (
                <span className="px-2 py-0.5 bg-secondary text-white text-xs font-semibold rounded">
                  NEW
                </span>
              )}
            </div>
            <p className="text-sm text-text-secondary line-clamp-2">
              {tool.description}
            </p>
          </div>
        </div>
        <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-muted text-text-primary rounded-lg font-medium transition-smooth hover:bg-primary hover:text-primary-foreground" disabled>
          <span>Use Tool</span>
          <Icon name="ArrowRightIcon" size={16} variant="outline" />
        </button>
      </div>
    );
  }

  return (
    <Link href={tool.route} className="block bg-card rounded-xl shadow-card p-6 transition-smooth hover:shadow-card-hover hover:scale-105">
      <div className="flex items-start gap-4 mb-4">
        <div className={`flex items-center justify-center w-12 h-12 ${getCategoryColor(tool.category)} rounded-lg flex-shrink-0`}>
          <Icon name={tool.icon as any} size={24} variant="outline" className="text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-lg font-heading font-bold text-text-primary truncate">
              {tool.name}
            </h3>
            {tool.isNew && (
              <span className="px-2 py-0.5 bg-secondary text-white text-xs font-semibold rounded">
                NEW
              </span>
            )}
          </div>
          <p className="text-sm text-text-secondary line-clamp-2">
            {tool.description}
          </p>
        </div>
      </div>
      <div className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-muted text-text-primary rounded-lg font-medium transition-smooth hover:bg-primary hover:text-primary-foreground">
        <span>Use Tool</span>
        <Icon name="ArrowRightIcon" size={16} variant="outline" />
      </div>
    </Link>
  );
};

export default ToolCard;