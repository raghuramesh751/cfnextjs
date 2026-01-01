'use client';

import { useState, useCallback } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FileUploadZoneProps {
  onFilesSelected: (files: File[]) => void;
  acceptedFormats?: string[];
  maxFiles?: number;
}

const FileUploadZone = ({ 
  onFilesSelected, 
  acceptedFormats = ['*'],
  maxFiles = 50 
}: FileUploadZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useState(() => {
    setIsHydrated(true);
  });

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!isDragging) setIsDragging(true);
  }, [isDragging]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > maxFiles) {
      alert(`Maximum ${maxFiles} files allowed`);
      return;
    }
    onFilesSelected(files);
  }, [maxFiles, onFilesSelected]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    if (files.length > maxFiles) {
      alert(`Maximum ${maxFiles} files allowed`);
      return;
    }
    onFilesSelected(files);
  }, [maxFiles, onFilesSelected]);

  if (!isHydrated) {
    return (
      <div className="border-2 border-dashed border-border rounded-lg p-12 text-center bg-muted/30">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Icon name="CloudArrowUpIcon" size={32} variant="outline" className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-heading font-semibold text-text-primary mb-2">
              Drop files here or click to browse
            </h3>
            <p className="text-sm text-text-secondary">
              Support for batch processing up to {maxFiles} files
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`border-2 border-dashed rounded-lg p-12 text-center transition-smooth cursor-pointer ${
        isDragging
          ? 'border-primary bg-primary/5 scale-[1.02]'
          : 'border-border bg-muted/30 hover:border-primary/50 hover:bg-muted/50'
      }`}
    >
      <input
        type="file"
        multiple
        onChange={handleFileInput}
        className="hidden"
        id="file-upload"
        accept={acceptedFormats.join(',')}
      />
      <label htmlFor="file-upload" className="cursor-pointer">
        <div className="flex flex-col items-center gap-4">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-smooth ${
            isDragging ? 'bg-primary/20 scale-110' : 'bg-primary/10'
          }`}>
            <Icon 
              name="CloudArrowUpIcon" 
              size={32} 
              variant="outline" 
              className={isDragging ? 'text-primary' : 'text-primary'} 
            />
          </div>
          <div>
            <h3 className="text-lg font-heading font-semibold text-text-primary mb-2">
              {isDragging ? 'Drop files here' : 'Drop files here or click to browse'}
            </h3>
            <p className="text-sm text-text-secondary">
              Support for batch processing up to {maxFiles} files
            </p>
            {acceptedFormats.length > 0 && acceptedFormats[0] !== '*' && (
              <p className="text-xs text-text-secondary mt-1">
                Accepted formats: {acceptedFormats.join(', ')}
              </p>
            )}
          </div>
        </div>
      </label>
    </div>
  );
};

export default FileUploadZone;