import { useRef, useState, DragEvent, ChangeEvent } from 'react';
import { Button } from '../../atoms';
import { Alert } from '../../atoms/Alert';
import { validatePDFFile } from '../../../utils';

export interface FileInputProps {
  onFileSelect: (file: File) => void;
  accept?: string;
  maxSize?: number;
  isLoading?: boolean;
  className?: string;
}

export const FileInput = ({
  onFileSelect,
  accept = 'application/pdf',
  maxSize,
  isLoading = false,
  className = '',
}: FileInputProps) => {
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    setError(null);
    const validation = validatePDFFile(file);
    
    if (!validation.valid) {
      setError(validation.error || 'Invalid file');
      return;
    }

    if (maxSize && file.size > maxSize) {
      setError(`File size must be less than ${maxSize / 1024 / 1024}MB`);
      return;
    }

    onFileSelect(file);
  };

  const handleFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className={`w-full max-w-2xl mx-auto p-4 sm:p-6 ${className}`}>
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`
          border-2 border-dashed rounded-2xl p-6 sm:p-8 md:p-12 text-center
          transition-all duration-300 transform
          ${isDragging 
            ? 'border-indigo-500 bg-gradient-to-br from-indigo-50 to-purple-50 scale-[1.02] shadow-lg' 
            : 'border-gray-300 bg-white hover:border-indigo-300 hover:shadow-md'
          }
        `}
      >
        <div className="mb-4 sm:mb-6">
          <div className={`mx-auto h-16 w-16 sm:h-20 sm:w-20 text-indigo-400 transition-transform duration-300 ${isDragging ? 'scale-110' : ''}`}>
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              className="w-full h-full"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
            </svg>
          </div>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
          Upload PDF Document
        </h3>
        <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
          Drag and drop your PDF file here, or click to browse
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileSelect}
          className="hidden"
          disabled={isLoading}
        />

        <Button
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading}
          isLoading={isLoading}
          size="lg"
          className="shadow-lg hover:shadow-xl transition-shadow"
        >
          Select PDF File
        </Button>

        {error && (
          <div className="mt-4 sm:mt-6">
            <Alert variant="error">{error}</Alert>
          </div>
        )}
      </div>
    </div>
  );
};

