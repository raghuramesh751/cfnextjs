import Icon from '@/components/ui/AppIcon';

interface StatItem {
  icon: string;
  label: string;
  value: string;
  color: string;
}

interface ConversionStatsProps {
  stats: StatItem[];
}

const ConversionStats = ({ stats }: ConversionStatsProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center mb-3"
              style={{ backgroundColor: `${stat.color}15` }}
            >
              <Icon 
                name={stat.icon as any} 
                size={24} 
                variant="outline"
                className={`text-[${stat.color}]`}
              />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-gray-600">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConversionStats;