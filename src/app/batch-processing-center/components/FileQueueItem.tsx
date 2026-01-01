'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

export interface QueueFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  progress: number;
  outputFormat?: string;
  errorMessage?: string;
}

interface FileQueueItemProps {
  file: QueueFile;
  onRemove: (id: string) => void;
  onRetry: (id: string) => void;
}

const FileQueueItem = ({ file, onRemove, onRetry }: FileQueueItemProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useState(() => {
    setIsHydrated(true);
  });

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const getStatusIcon = () => {
    switch (file.status) {
      case 'pending':
        return <Icon name="ClockIcon" size={20} variant="outline" className="text-text-secondary" />;
      case 'processing':
        return <Icon name="ArrowPathIcon" size={20} variant="outline" className="text-[#007BFF] animate-spin" />;
      case 'completed':
        return <Icon name="CheckCircleIcon" size={20} variant="solid" className="text-[#28A745]" />;
      case 'error':
        return <Icon name="XCircleIcon" size={20} variant="solid" className="text-[#DC3545]" />;
      default:
        return null;
    }
  };

  const getStatusColor = () => {
    switch (file.status) {
      case 'pending':
        return 'bg-gray-200';
      case 'processing':
        return 'bg-[#007BFF]';
      case 'completed':
        return 'bg-[#28A745]';
      case 'error':
        return 'bg-[#DC3545]';
      default:
        return 'bg-gray-200';
    }
  };

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-lg p-4 border border-border">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
            <Icon name="DocumentIcon" size={20} variant="outline" className="text-text-secondary" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <h4 className="font-medium text-text-primary truncate">{file.name}</h4>
              <div className="flex items-center gap-2 ml-2">
                {getStatusIcon()}
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <span>{formatFileSize(file.size)}</span>
              <span>•</span>
              <span>{file.type.toUpperCase()}</span>
              {file.outputFormat && (
                <>
                  <span>→</span>
                  <span>{file.outputFormat.toUpperCase()}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg p-4 border border-border hover:shadow-card transition-smooth">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
          <Icon name="DocumentIcon" size={20} variant="outline" className="text-text-secondary" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h4 className="font-medium text-text-primary truncate">{file.name}</h4>
            <div className="flex items-center gap-2 ml-2">
              {getStatusIcon()}
              {file.status !== 'processing' && (
                <button
                  onClick={() => onRemove(file.id)}
                  className="p-1 rounded hover:bg-muted transition-smooth"
                  aria-label="Remove file"
                >
                  <Icon name="XMarkIcon" size={16} variant="outline" className="text-text-secondary" />
                </button>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-xs text-text-secondary mb-2">
            <span>{formatFileSize(file.size)}</span>
            <span>•</span>
            <span>{file.type.toUpperCase()}</span>
            {file.outputFormat && (
              <>
                <span>→</span>
                <span>{file.outputFormat.toUpperCase()}</span>
              </>
            )}
          </div>

          {file.status === 'processing' && (
            <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
              <div
                className={`h-full ${getStatusColor()} transition-all duration-300`}
                style={{ width: `${file.progress}%` }}
              />
            </div>
          )}

          {file.status === 'error' && file.errorMessage && (
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-[#DC3545]">{file.errorMessage}</p>
              <button
                onClick={() => onRetry(file.id)}
                className="text-xs text-primary hover:underline"
              >
                Retry
              </button>
            </div>
          )}

          {file.status === 'completed' && (
            <button className="text-xs text-primary hover:underline mt-1">
              Download
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FileQueueItem;