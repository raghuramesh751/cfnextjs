'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface BatchControlsProps {
  totalFiles: number;
  completedFiles: number;
  processingFiles: number;
  errorFiles: number;
  onStartBatch: () => void;
  onPauseBatch: () => void;
  onClearCompleted: () => void;
  onClearAll: () => void;
  isProcessing: boolean;
}

const BatchControls = ({
  totalFiles,
  completedFiles,
  processingFiles,
  errorFiles,
  onStartBatch,
  onPauseBatch,
  onClearCompleted,
  onClearAll,
  isProcessing
}: BatchControlsProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useState(() => {
    setIsHydrated(true);
  });

  const pendingFiles = totalFiles - completedFiles - processingFiles - errorFiles;
  const progressPercentage = totalFiles > 0 ? (completedFiles / totalFiles) * 100 : 0;

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-lg p-6 border border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 flex-1">
            <div className="text-center lg:text-left">
              <p className="text-2xl font-heading font-bold text-text-primary">{totalFiles}</p>
              <p className="text-sm text-text-secondary">Total Files</p>
            </div>
            <div className="text-center lg:text-left">
              <p className="text-2xl font-heading font-bold text-[#28A745]">{completedFiles}</p>
              <p className="text-sm text-text-secondary">Completed</p>
            </div>
            <div className="text-center lg:text-left">
              <p className="text-2xl font-heading font-bold text-[#007BFF]">{processingFiles}</p>
              <p className="text-sm text-text-secondary">Processing</p>
            </div>
            <div className="text-center lg:text-left">
              <p className="text-2xl font-heading font-bold text-[#DC3545]">{errorFiles}</p>
              <p className="text-sm text-text-secondary">Errors</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg p-6 border border-border">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 flex-1">
          <div className="text-center lg:text-left">
            <p className="text-2xl font-heading font-bold text-text-primary">{totalFiles}</p>
            <p className="text-sm text-text-secondary">Total Files</p>
          </div>
          <div className="text-center lg:text-left">
            <p className="text-2xl font-heading font-bold text-[#28A745]">{completedFiles}</p>
            <p className="text-sm text-text-secondary">Completed</p>
          </div>
          <div className="text-center lg:text-left">
            <p className="text-2xl font-heading font-bold text-[#007BFF]">{processingFiles}</p>
            <p className="text-sm text-text-secondary">Processing</p>
          </div>
          <div className="text-center lg:text-left">
            <p className="text-2xl font-heading font-bold text-[#DC3545]">{errorFiles}</p>
            <p className="text-sm text-text-secondary">Errors</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {!isProcessing && totalFiles > 0 && pendingFiles > 0 && (
            <button
              onClick={onStartBatch}
              className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-heading font-semibold transition-smooth hover:shadow-primary-hover hover:scale-105"
            >
              <Icon name="PlayIcon" size={20} variant="solid" />
              <span>Start Batch</span>
            </button>
          )}

          {isProcessing && (
            <button
              onClick={onPauseBatch}
              className="flex items-center gap-2 px-6 py-2.5 bg-[#FD7E14] text-white rounded-lg font-heading font-semibold transition-smooth hover:shadow-card-hover"
            >
              <Icon name="PauseIcon" size={20} variant="solid" />
              <span>Pause</span>
            </button>
          )}

          {completedFiles > 0 && (
            <button
              onClick={onClearCompleted}
              className="flex items-center gap-2 px-4 py-2.5 bg-muted text-text-primary rounded-lg font-medium transition-smooth hover:bg-gray-300"
            >
              <Icon name="CheckIcon" size={20} variant="outline" />
              <span>Clear Completed</span>
            </button>
          )}

          {totalFiles > 0 && (
            <button
              onClick={onClearAll}
              className="flex items-center gap-2 px-4 py-2.5 bg-muted text-text-primary rounded-lg font-medium transition-smooth hover:bg-gray-300"
            >
              <Icon name="TrashIcon" size={20} variant="outline" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {totalFiles > 0 && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-primary">Overall Progress</span>
            <span className="text-sm font-medium text-text-primary">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default BatchControls;