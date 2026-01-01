import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface RelatedTool {
  name: string;
  description: string;
  icon: string;
  category: string;
  categoryColor: string;
  href: string;
}

interface RelatedToolsProps {
  tools: RelatedTool[];
}

const RelatedTools = ({ tools }: RelatedToolsProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Related Tools You Might Need
      </h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool, index) => (
          <Link
            key={index}
            href={tool.href}
            className="group bg-gray-50 rounded-lg p-6 border border-gray-200 transition-all hover:shadow-lg hover:border-gray-300"
          >
            <div className="flex items-start gap-4 mb-4">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${tool.categoryColor}15` }}
              >
                <Icon 
                  name={tool.icon as any} 
                  size={24} 
                  variant="outline"
                  className={`text-[${tool.categoryColor}]`}
                />
              </div>
              <div className="flex-1 min-w-0">
                <span 
                  className="inline-block px-2 py-1 rounded text-xs font-medium text-white mb-2"
                  style={{ backgroundColor: tool.categoryColor }}
                >
                  {tool.category}
                </span>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-red-500 transition-colors">
                  {tool.name}
                </h3>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              {tool.description}
            </p>
            <div className="flex items-center gap-2 text-red-500 font-medium text-sm">
              <span>Try this tool</span>
              <Icon name="ArrowRightIcon" size={16} variant="outline" className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedTools;