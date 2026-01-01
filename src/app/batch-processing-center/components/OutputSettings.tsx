'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface OutputSettingsProps {
  selectedFormat: string;
  onFormatChange: (format: string) => void;
  availableFormats: string[];
  quality: number;
  onQualityChange: (quality: number) => void;
}

const OutputSettings = ({
  selectedFormat,
  onFormatChange,
  availableFormats,
  quality,
  onQualityChange
}: OutputSettingsProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  useState(() => {
    setIsHydrated(true);
  });

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-lg p-6 border border-border">
        <h3 className="text-lg font-heading font-semibold text-text-primary mb-4 flex items-center gap-2">
          <Icon name="Cog6ToothIcon" size={24} variant="outline" className="text-primary" />
          Output Settings
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Output Format
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2">
              {availableFormats.map((format) => (
                <button
                  key={format}
                  className="px-4 py-2 rounded-lg border-2 border-border bg-card text-text-primary font-medium transition-smooth"
                >
                  {format}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg p-6 border border-border">
      <h3 className="text-lg font-heading font-semibold text-text-primary mb-4 flex items-center gap-2">
        <Icon name="Cog6ToothIcon" size={24} variant="outline" className="text-primary" />
        Output Settings
      </h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Output Format
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2">
            {availableFormats.map((format) => (
              <button
                key={format}
                onClick={() => onFormatChange(format)}
                className={`px-4 py-2 rounded-lg border-2 font-medium transition-smooth ${
                  selectedFormat === format
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-text-primary hover:border-primary/50'
                }`}
              >
                {format}
              </button>
            ))}
          </div>
        </div>

        <div>
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <Icon 
              name={showAdvanced ? 'ChevronUpIcon' : 'ChevronDownIcon'} 
              size={16} 
              variant="outline" 
            />
            <span>{showAdvanced ? 'Hide' : 'Show'} Advanced Options</span>
          </button>
        </div>

        {showAdvanced && (
          <div className="space-y-4 pt-4 border-t border-border">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Quality: {quality}%
              </label>
              <input
                type="range"
                min="1"
                max="100"
                value={quality}
                onChange={(e) => onQualityChange(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-text-secondary mt-1">
                <span>Lower Size</span>
                <span>Higher Quality</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary"
                  />
                  <span className="text-sm text-text-primary">Preserve metadata</span>
                </label>
              </div>
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary"
                  />
                  <span className="text-sm text-text-primary">Auto-optimize</span>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OutputSettings;