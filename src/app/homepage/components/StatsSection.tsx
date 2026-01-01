interface StatsSectionProps {
  className?: string;
}

const StatsSection = ({ className = '' }: StatsSectionProps) => {
  const stats = [
    { label: 'Files Processed', value: '2.5M+', icon: '📊' },
    { label: 'Active Users', value: '150K+', icon: '👥' },
    { label: 'Tools Available', value: '50+', icon: '🛠️' },
    { label: 'Uptime', value: '99.9%', icon: '⚡' },
  ];

  return (
    <section className={`py-16 px-6 bg-card ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-heading font-bold text-text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-text-secondary font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;