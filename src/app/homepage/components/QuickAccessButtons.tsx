import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface QuickAccessButtonsProps {
  className?: string;
}

const QuickAccessButtons = ({ className = '' }: QuickAccessButtonsProps) => {
  const quickActions = [
    {
      name: 'PDF to Word',
      icon: 'DocumentTextIcon',
      color: 'bg-[#28A745]',
      route: '/individual-tool-pages',
    },
    {
      name: 'Compress Image',
      icon: 'PhotoIcon',
      color: 'bg-[#007BFF]',
      route: '/individual-tool-pages',
    },
    {
      name: 'Merge PDF',
      icon: 'DocumentDuplicateIcon',
      color: 'bg-[#28A745]',
      route: '/individual-tool-pages',
    },
    {
      name: 'Convert to PDF',
      icon: 'ArrowsRightLeftIcon',
      color: 'bg-[#FD7E14]',
      route: '/individual-tool-pages',
    },
    {
      name: 'Resize Image',
      icon: 'ArrowsPointingOutIcon',
      color: 'bg-[#007BFF]',
      route: '/individual-tool-pages',
    },
    {
      name: 'Split PDF',
      icon: 'ScissorsIcon',
      color: 'bg-[#28A745]',
      route: '/individual-tool-pages',
    },
  ];

  return (
    <section className={`py-16 px-6 bg-background ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary mb-4">
            Quick Access
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Jump straight to the most commonly used conversion tools
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              href={action.route}
              className="flex flex-col items-center gap-3 p-6 bg-card rounded-xl shadow-card transition-smooth hover:shadow-card-hover hover:scale-105"
            >
              <div className={`flex items-center justify-center w-14 h-14 ${action.color} rounded-lg`}>
                <Icon name={action.icon as any} size={28} variant="outline" className="text-white" />
              </div>
              <span className="text-sm font-medium text-text-primary text-center">
                {action.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickAccessButtons;