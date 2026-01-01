import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import Link from 'next/link';

interface Resource {
  title: string;
  description: string;
  image: string;
  alt: string;
  category: string;
  readTime: string;
  href: string;
}

interface RelatedResourcesProps {
  resources: Resource[];
}

const RelatedResources = ({ resources }: RelatedResourcesProps) => {
  return (
    <div className="bg-card rounded-xl shadow-card p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-heading font-bold text-text-primary flex items-center gap-3">
            <Icon name="BookOpenIcon" size={28} variant="outline" className="text-primary" />
            Related Resources & Guides
          </h2>
          <p className="text-text-secondary mt-1">
            Learn best practices and optimization techniques
          </p>
        </div>
        <Link 
          href="/knowledge-center"
          className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
        >
          <span>View All</span>
          <Icon name="ArrowRightIcon" size={20} variant="outline" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource, index) => (
          <Link key={index} href={resource.href}>
            <div className="group bg-background rounded-lg overflow-hidden border border-border transition-smooth hover:shadow-card-hover hover:-translate-y-1 cursor-pointer h-full flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <AppImage
                  src={resource.image}
                  alt={resource.alt}
                  className="w-full h-full object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-primary text-white text-xs font-semibold rounded-md">
                    {resource.category}
                  </span>
                </div>
              </div>
              
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-lg font-heading font-bold text-text-primary mb-2 group-hover:text-primary transition-smooth line-clamp-2">
                  {resource.title}
                </h3>
                <p className="text-sm text-text-secondary mb-4 line-clamp-3 flex-1">
                  {resource.description}
                </p>
                
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div className="flex items-center gap-2 text-text-secondary text-xs">
                    <Icon name="ClockIcon" size={16} variant="outline" />
                    <span>{resource.readTime}</span>
                  </div>
                  <div className="flex items-center gap-1 text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                    <span>Read More</span>
                    <Icon name="ArrowRightIcon" size={16} variant="outline" />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedResources;