'use client';


import Icon from '@/components/ui/AppIcon';

interface ToolHeroProps {
  toolName: string;
  description: string;
  category: string;
  categoryColor: string;
  isNew?: boolean;
}

const ToolHero = ({ toolName, description, category, categoryColor, isNew = false }: ToolHeroProps) => {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span 
                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium text-white"
                style={{ backgroundColor: categoryColor }}
              >
                {category}
              </span>
              {isNew && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-600 text-white">
                  <Icon name="SparklesIcon" size={16} variant="solid" className="mr-1" />
                  New
                </span>
              )}
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              {toolName}
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl">
              {description}
            </p>
          </div>
          
          <div className="flex flex-col gap-3 lg:min-w-[200px]">
            <button className="flex items-center justify-center gap-2 px-6 py-3 bg-red-500 text-white rounded-lg font-semibold transition-smooth hover:bg-red-600 hover:shadow-lg">
              <Icon name="ArrowUpTrayIcon" size={20} variant="outline" />
              <span>Upload Files</span>
            </button>
            <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-700 border-2 border-gray-300 rounded-lg font-semibold transition-smooth hover:border-gray-400 hover:bg-gray-50">
              <Icon name="BookmarkIcon" size={20} variant="outline" />
              <span>Bookmark Tool</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolHero;