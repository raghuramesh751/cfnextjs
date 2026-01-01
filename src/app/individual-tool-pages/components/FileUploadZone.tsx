'use client';

import { useState, useRef, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FileUploadZoneProps {
  acceptedFormats: string[];
  maxFileSize: string;
  onFilesSelected?: (files: File[]) => void;
}

const FileUploadZone = ({ acceptedFormats, maxFileSize, onFilesSelected }: FileUploadZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      handleFiles(files);
    }
  };

  const handleFiles = (files: File[]) => {
    setSelectedFiles(files);
    if (onFilesSelected) {
      onFilesSelected(files);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(newFiles);
    if (onFilesSelected) {
      onFilesSelected(newFiles);
    }
  };

  if (!isHydrated) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Icon name="ArrowUpTrayIcon" size={32} variant="outline" className="text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Upload Your Files
          </h3>
          <p className="text-gray-600 mb-4">
            Drag and drop files here or click to browse
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={acceptedFormats.join(',')}
        onChange={handleFileSelect}
        className="hidden"
      />
      
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-12 text-center transition-all ${
          isDragging 
            ? 'border-red-500 bg-red-50' :'border-gray-300 hover:border-gray-400'
        }`}
      >
        <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
          <Icon name="ArrowUpTrayIcon" size={32} variant="outline" className="text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {isDragging ? 'Drop files here' : 'Upload Your Files'}
        </h3>
        <p className="text-gray-600 mb-4">
          Drag and drop files here or click to browse
        </p>
        <button
          onClick={handleBrowseClick}
          className="inline-flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-lg font-semibold transition-smooth hover:bg-red-600"
        >
          <Icon name="FolderOpenIcon" size={20} variant="outline" />
          <span>Browse Files</span>
        </button>
        <div className="mt-4 text-sm text-gray-500">
          <p>Accepted formats: {acceptedFormats.join(', ')}</p>
          <p>Maximum file size: {maxFileSize}</p>
        </div>
      </div>

      {selectedFiles.length > 0 && (
        <div className="mt-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">
            Selected Files ({selectedFiles.length})
          </h4>
          <div className="space-y-3">
            {selectedFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="DocumentIcon" size={20} variant="solid" className="text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => removeFile(index)}
                  className="ml-4 p-2 text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                >
                  <Icon name="XMarkIcon" size={20} variant="outline" />
                </button>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold transition-smooth hover:bg-green-700">
            <Icon name="ArrowPathIcon" size={20} variant="outline" />
            <span>Convert {selectedFiles.length} File{selectedFiles.length > 1 ? 's' : ''}</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default FileUploadZone;