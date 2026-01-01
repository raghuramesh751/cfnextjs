'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface ConversionType {
  id: string;
  name: string;
  icon: string;
  fromFormats: string[];
  toFormats: string[];
  color: string;
}

interface ConversionTypeSelectorProps {
  onTypeSelect: (type: ConversionType) => void;
  selectedType: ConversionType | null;
}

const ConversionTypeSelector = ({ onTypeSelect, selectedType }: ConversionTypeSelectorProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useState(() => {
    setIsHydrated(true);
  });

  const conversionTypes: ConversionType[] = [
    {
      id: 'image',
      name: 'Image Conversion',
      icon: 'PhotoIcon',
      fromFormats: ['JPG', 'PNG', 'WEBP', 'GIF', 'BMP', 'TIFF'],
      toFormats: ['JPG', 'PNG', 'WEBP', 'GIF', 'BMP', 'TIFF', 'SVG'],
      color: 'bg-[#007BFF]'
    },
    {
      id: 'pdf',
      name: 'PDF Operations',
      icon: 'DocumentTextIcon',
      fromFormats: ['PDF', 'DOCX', 'XLSX', 'PPTX', 'TXT'],
      toFormats: ['PDF', 'DOCX', 'JPG', 'PNG'],
      color: 'bg-[#28A745]'
    },
    {
      id: 'document',
      name: 'Document Conversion',
      icon: 'DocumentIcon',
      fromFormats: ['DOCX', 'DOC', 'TXT', 'RTF', 'ODT'],
      toFormats: ['PDF', 'DOCX', 'TXT', 'HTML', 'MD'],
      color: 'bg-[#FD7E14]'
    },
    {
      id: 'video',
      name: 'Video Processing',
      icon: 'VideoCameraIcon',
      fromFormats: ['MP4', 'AVI', 'MOV', 'MKV', 'WEBM'],
      toFormats: ['MP4', 'AVI', 'MOV', 'WEBM', 'GIF'],
      color: 'bg-[#DC3545]'
    },
    {
      id: 'audio',
      name: 'Audio Conversion',
      icon: 'MusicalNoteIcon',
      fromFormats: ['MP3', 'WAV', 'AAC', 'FLAC', 'OGG'],
      toFormats: ['MP3', 'WAV', 'AAC', 'FLAC', 'OGG', 'M4A'],
      color: 'bg-[#6C757D]'
    },
    {
      id: 'archive',
      name: 'Archive Management',
      icon: 'ArchiveBoxIcon',
      fromFormats: ['ZIP', 'RAR', '7Z', 'TAR', 'GZ'],
      toFormats: ['ZIP', 'RAR', '7Z', 'TAR'],
      color: 'bg-[#17A2B8]'
    }
  ];

  if (!isHydrated) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {conversionTypes.map((type) => (
          <div
            key={type.id}
            className="bg-card rounded-lg p-6 border-2 border-border transition-smooth cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-lg ${type.color} flex items-center justify-center flex-shrink-0`}>
                <Icon name={type.icon as any} size={24} variant="outline" className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-heading font-semibold text-text-primary mb-2">
                  {type.name}
                </h3>
                <p className="text-xs text-text-secondary mb-3">
                  From: {type.fromFormats.slice(0, 3).join(', ')}
                  {type.fromFormats.length > 3 && ` +${type.fromFormats.length - 3}`}
                </p>
                <p className="text-xs text-text-secondary">
                  To: {type.toFormats.slice(0, 3).join(', ')}
                  {type.toFormats.length > 3 && ` +${type.toFormats.length - 3}`}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {conversionTypes.map((type) => (
        <button
          key={type.id}
          onClick={() => onTypeSelect(type)}
          className={`bg-card rounded-lg p-6 border-2 transition-smooth text-left hover:shadow-card-hover ${
            selectedType?.id === type.id
              ? 'border-primary shadow-card-hover'
              : 'border-border hover:border-primary/50'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-lg ${type.color} flex items-center justify-center flex-shrink-0`}>
              <Icon name={type.icon as any} size={24} variant="outline" className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-heading font-semibold text-text-primary mb-2">
                {type.name}
              </h3>
              <p className="text-xs text-text-secondary mb-3">
                From: {type.fromFormats.slice(0, 3).join(', ')}
                {type.fromFormats.length > 3 && ` +${type.fromFormats.length - 3}`}
              </p>
              <p className="text-xs text-text-secondary">
                To: {type.toFormats.slice(0, 3).join(', ')}
                {type.toFormats.length > 3 && ` +${type.toFormats.length - 3}`}
              </p>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default ConversionTypeSelector;