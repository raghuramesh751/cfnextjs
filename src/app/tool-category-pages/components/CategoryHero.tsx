import Icon from '@/components/ui/AppIcon';

interface CategoryHeroProps {
  title: string;
  description: string;
  icon: string;
  color: string;
  toolCount: number;
}

const CategoryHero = ({ title, description, icon, color, toolCount }: CategoryHeroProps) => {
  return (
    <div className={`relative overflow-hidden rounded-2xl ${color} p-8 md:p-12`}>
      <div className="relative z-10 max-w-4xl">
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl">
            <Icon name={icon as any} size={32} variant="outline" className="text-white" />
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-white">
              {title}
            </h1>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold text-white">
              {toolCount} Tools
            </span>
          </div>
        </div>
        <p className="text-lg text-white/90 leading-relaxed max-w-3xl">
          {description}
        </p>
      </div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
    </div>
  );
};

export default CategoryHero;