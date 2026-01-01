'use client';

import { useState, useCallback } from 'react';
import FileUploadZone from './FileUploadZone';
import ConversionTypeSelector from './ConversionTypeSelector';
import FileQueueItem, { QueueFile } from './FileQueueItem';
import BatchControls from './BatchControls';
import OutputSettings from './OutputSettings';
import Icon from '@/components/ui/AppIcon';

interface ConversionType {
  id: string;
  name: string;
  icon: string;
  fromFormats: string[];
  toFormats: string[];
  color: string;
}

const BatchProcessingInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedType, setSelectedType] = useState<ConversionType | null>(null);
  const [fileQueue, setFileQueue] = useState<QueueFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState('');
  const [quality, setQuality] = useState(85);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'processing' | 'completed' | 'error'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'size' | 'status'>('name');

  useState(() => {
    setIsHydrated(true);
  });

  const handleFilesSelected = useCallback((files: File[]) => {
    const newFiles: QueueFile[] = files.map((file, index) => ({
      id: `file-${Date.now()}-${index}`,
      name: file.name,
      size: file.size,
      type: file.name.split('.').pop() || 'unknown',
      status: 'pending',
      progress: 0,
      outputFormat: selectedFormat || undefined
    }));
    setFileQueue(prev => [...prev, ...newFiles]);
  }, [selectedFormat]);

  const handleTypeSelect = useCallback((type: ConversionType) => {
    setSelectedType(type);
    if (type.toFormats.length > 0) {
      setSelectedFormat(type.toFormats[0]);
    }
  }, []);

  const handleRemoveFile = useCallback((id: string) => {
    setFileQueue(prev => prev.filter(file => file.id !== id));
  }, []);

  const handleRetryFile = useCallback((id: string) => {
    setFileQueue(prev =>
      prev.map(file =>
        file.id === id
          ? { ...file, status: 'pending', progress: 0, errorMessage: undefined }
          : file
      )
    );
  }, []);

  const handleStartBatch = useCallback(() => {
    setIsProcessing(true);
    
    const pendingFiles = fileQueue.filter(f => f.status === 'pending');
    
    pendingFiles.forEach((file, index) => {
      setTimeout(() => {
        setFileQueue(prev =>
          prev.map(f =>
            f.id === file.id ? { ...f, status: 'processing', progress: 0 } : f
          )
        );

        const progressInterval = setInterval(() => {
          setFileQueue(prev =>
            prev.map(f => {
              if (f.id === file.id && f.status === 'processing') {
                const newProgress = Math.min(f.progress + 10, 100);
                if (newProgress === 100) {
                  clearInterval(progressInterval);
                  setTimeout(() => {
                    setFileQueue(prev2 =>
                      prev2.map(f2 =>
                        f2.id === file.id
                          ? { ...f2, status: Math.random() > 0.1 ? 'completed' : 'error', 
                              errorMessage: Math.random() > 0.1 ? undefined : 'Conversion failed: Invalid format' }
                          : f2
                      )
                    );
                  }, 200);
                }
                return { ...f, progress: newProgress };
              }
              return f;
            })
          );
        }, 300);
      }, index * 500);
    });

    setTimeout(() => {
      setIsProcessing(false);
    }, (pendingFiles.length * 500) + 3500);
  }, [fileQueue]);

  const handlePauseBatch = useCallback(() => {
    setIsProcessing(false);
  }, []);

  const handleClearCompleted = useCallback(() => {
    setFileQueue(prev => prev.filter(file => file.status !== 'completed'));
  }, []);

  const handleClearAll = useCallback(() => {
    if (window.confirm('Are you sure you want to clear all files?')) {
      setFileQueue([]);
      setIsProcessing(false);
    }
  }, []);

  const handleFormatChange = useCallback((format: string) => {
    setSelectedFormat(format);
    setFileQueue(prev =>
      prev.map(file => ({ ...file, outputFormat: format }))
    );
  }, []);

  const handleQualityChange = useCallback((newQuality: number) => {
    setQuality(newQuality);
  }, []);

  const getFilteredAndSortedFiles = useCallback(() => {
    let filtered = fileQueue;
    
    if (filterStatus !== 'all') {
      filtered = filtered.filter(file => file.status === filterStatus);
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'size':
          return b.size - a.size;
        case 'status':
          const statusOrder = { pending: 0, processing: 1, completed: 2, error: 3 };
          return statusOrder[a.status] - statusOrder[b.status];
        default:
          return 0;
      }
    });

    return sorted;
  }, [fileQueue, filterStatus, sortBy]);

  const completedFiles = fileQueue.filter(f => f.status === 'completed').length;
  const processingFiles = fileQueue.filter(f => f.status === 'processing').length;
  const errorFiles = fileQueue.filter(f => f.status === 'error').length;

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-8">
            <h1 className="text-4xl font-heading font-bold text-text-primary mb-3">
              Batch Processing Center
            </h1>
            <p className="text-lg text-text-secondary">
              Process multiple files simultaneously with professional-grade conversion tools
            </p>
          </div>

          <div className="space-y-6">
            <ConversionTypeSelector
              onTypeSelect={() => {}}
              selectedType={null}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold text-text-primary mb-3">
            Batch Processing Center
          </h1>
          <p className="text-lg text-text-secondary">
            Process multiple files simultaneously with professional-grade conversion tools
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-card rounded-lg p-6 border border-border">
            <h2 className="text-xl font-heading font-semibold text-text-primary mb-4 flex items-center gap-2">
              <Icon name="FolderIcon" size={24} variant="outline" className="text-primary" />
              Step 1: Select Conversion Type
            </h2>
            <ConversionTypeSelector
              onTypeSelect={handleTypeSelect}
              selectedType={selectedType}
            />
          </div>

          {selectedType && (
            <>
              <div className="bg-card rounded-lg p-6 border border-border">
                <h2 className="text-xl font-heading font-semibold text-text-primary mb-4 flex items-center gap-2">
                  <Icon name="CloudArrowUpIcon" size={24} variant="outline" className="text-primary" />
                  Step 2: Upload Files
                </h2>
                <FileUploadZone
                  onFilesSelected={handleFilesSelected}
                  acceptedFormats={selectedType.fromFormats.map(f => `.${f.toLowerCase()}`)}
                  maxFiles={50}
                />
              </div>

              {selectedType.toFormats.length > 0 && (
                <OutputSettings
                  selectedFormat={selectedFormat}
                  onFormatChange={handleFormatChange}
                  availableFormats={selectedType.toFormats}
                  quality={quality}
                  onQualityChange={handleQualityChange}
                />
              )}
            </>
          )}

          {fileQueue.length > 0 && (
            <>
              <BatchControls
                totalFiles={fileQueue.length}
                completedFiles={completedFiles}
                processingFiles={processingFiles}
                errorFiles={errorFiles}
                onStartBatch={handleStartBatch}
                onPauseBatch={handlePauseBatch}
                onClearCompleted={handleClearCompleted}
                onClearAll={handleClearAll}
                isProcessing={isProcessing}
              />

              <div className="bg-card rounded-lg p-6 border border-border">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <h2 className="text-xl font-heading font-semibold text-text-primary flex items-center gap-2">
                    <Icon name="QueueListIcon" size={24} variant="outline" className="text-primary" />
                    Processing Queue ({getFilteredAndSortedFiles().length})
                  </h2>

                  <div className="flex flex-wrap gap-3">
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value as any)}
                      className="px-4 py-2 bg-muted border border-border rounded-lg text-sm font-medium text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="all">All Files</option>
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="completed">Completed</option>
                      <option value="error">Errors</option>
                    </select>

                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="px-4 py-2 bg-muted border border-border rounded-lg text-sm font-medium text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="name">Sort by Name</option>
                      <option value="size">Sort by Size</option>
                      <option value="status">Sort by Status</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-3 max-h-[600px] overflow-y-auto">
                  {getFilteredAndSortedFiles().map((file) => (
                    <FileQueueItem
                      key={file.id}
                      file={file}
                      onRemove={handleRemoveFile}
                      onRetry={handleRetryFile}
                    />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BatchProcessingInteractive;