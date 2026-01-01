import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

interface ToolCardProps {
  name: string;
  description: string;
  icon: string;
  iconColor: string;
  formats: string[];
  isNew?: boolean;
  isPopular?: boolean;
  href: string;
}

const ToolCard = ({ 
  name, 
  description, 
  icon, 
  iconColor, 
  formats, 
  isNew, 
  isPopular,
  href 
}: ToolCardProps) => {
  return (
    <Link href={href}>
      <div className="group relative bg-card rounded-xl p-6 shadow-card transition-smooth hover:shadow-card-hover hover:-translate-y-1 cursor-pointer border border-border h-full flex flex-col">
        {(isNew || isPopular) && (
          <div className="absolute top-4 right-4 flex gap-2">
            {isNew && (
              <span className="px-2 py-1 bg-secondary text-white text-xs font-semibold rounded-md">
                NEW
              </span>
            )}
            {isPopular && (
              <span className="px-2 py-1 bg-warning text-white text-xs font-semibold rounded-md flex items-center gap-1">
                <Icon name="FireIcon" size={12} variant="solid" />
                POPULAR
              </span>
            )}
          </div>
        )}
        
        <div className="flex items-start gap-4 mb-4">
          <div className={`flex items-center justify-center w-12 h-12 ${iconColor} rounded-lg transition-smooth group-hover:scale-110`}>
            <Icon name={icon as any} size={24} variant="outline" className="text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-heading font-bold text-text-primary mb-1 group-hover:text-primary transition-smooth">
              {name}
            </h3>
            <p className="text-sm text-text-secondary line-clamp-2">
              {description}
            </p>
          </div>
        </div>
        
        <div className="mt-auto pt-4 border-t border-border">
          <div className="flex flex-wrap gap-2">
            {formats.slice(0, 4).map((format, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-muted text-text-secondary text-xs font-medium rounded"
              >
                {format}
              </span>
            ))}
            {formats.length > 4 && (
              <span className="px-2 py-1 bg-muted text-text-secondary text-xs font-medium rounded">
                +{formats.length - 4} more
              </span>
            )}
          </div>
        </div>
        
        <div className="flex items-center justify-end mt-4 text-primary font-semibold text-sm group-hover:gap-2 transition-all">
          <span>Try Now</span>
          <Icon name="ArrowRightIcon" size={16} variant="outline" className="transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
};

export default ToolCard;