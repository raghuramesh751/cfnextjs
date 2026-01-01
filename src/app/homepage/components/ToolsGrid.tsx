import ToolCard from './ToolCard';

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

interface ToolsGridProps {
  tools: Tool[];
  activeCategory: string;
}

const ToolsGrid = ({ tools, activeCategory }: ToolsGridProps) => {
  const filteredTools = activeCategory === 'all' 
    ? tools 
    : tools.filter(tool => tool.category === activeCategory);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredTools.map((tool) => (
        <ToolCard key={tool.id} tool={tool} />
      ))}
    </div>
  );
};

export default ToolsGrid;