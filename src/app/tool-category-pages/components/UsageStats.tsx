'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Stat {
  label: string;
  value: string;
  icon: string;
  color: string;
  trend?: string;
}

interface UsageStatsProps {
  stats: Stat[];
}

const UsageStats = ({ stats }: UsageStatsProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-card rounded-xl p-6 shadow-card border border-border">
            <div className="flex items-start justify-between mb-4">
              <div className={`flex items-center justify-center w-12 h-12 ${stat.color} rounded-lg`}>
                <Icon name={stat.icon as any} size={24} variant="outline" className="text-white" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-heading font-bold text-text-primary">
                {stat.value}
              </p>
              <p className="text-sm text-text-secondary">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div 
          key={index} 
          className="bg-card rounded-xl p-6 shadow-card border border-border transition-smooth hover:shadow-card-hover hover:-translate-y-1"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`flex items-center justify-center w-12 h-12 ${stat.color} rounded-lg`}>
              <Icon name={stat.icon as any} size={24} variant="outline" className="text-white" />
            </div>
            {stat.trend && (
              <span className="flex items-center gap-1 px-2 py-1 bg-success/10 text-success text-xs font-semibold rounded">
                <Icon name="ArrowTrendingUpIcon" size={12} variant="solid" />
                {stat.trend}
              </span>
            )}
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-heading font-bold text-text-primary">
              {stat.value}
            </p>
            <p className="text-sm text-text-secondary">
              {stat.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UsageStats;