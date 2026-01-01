import Icon from '@/components/ui/AppIcon';

interface TrustBadgesProps {
  className?: string;
}

const TrustBadges = ({ className = '' }: TrustBadgesProps) => {
  const badges = [
    {
      icon: 'ShieldCheckIcon',
      title: 'SSL Encrypted',
      description: 'Bank-level security',
    },
    {
      icon: 'LockClosedIcon',
      title: 'GDPR Compliant',
      description: 'Privacy guaranteed',
    },
    {
      icon: 'CloudArrowUpIcon',
      title: 'No File Storage',
      description: 'Auto-deleted after 1 hour',
    },
    {
      icon: 'BoltIcon',
      title: '99.9% Uptime',
      description: 'Always available',
    },
  ];

  return (
    <section className={`py-16 px-6 bg-card ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary mb-4">
            Your Security is Our Priority
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Enterprise-grade security and privacy protection for all your files
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6 bg-muted rounded-xl transition-smooth hover:shadow-card"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-success/10 rounded-full mb-4">
                <Icon name={badge.icon as any} size={32} variant="outline" className="text-success" />
              </div>
              <h3 className="text-lg font-heading font-bold text-text-primary mb-2">
                {badge.title}
              </h3>
              <p className="text-sm text-text-secondary">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;