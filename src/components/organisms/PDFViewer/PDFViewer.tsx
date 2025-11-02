import { useState, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { Button, Input, Alert } from '../../atoms';
import { APP_CONFIG } from '../../../config/index';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.js',
  import.meta.url,
).toString();

export interface PDFViewerProps {
  url: string;
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export const PDFViewer = ({
  url,
  totalPages,
  currentPage,
  onPageChange,
  className = '',
}: PDFViewerProps) => {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setLoading(false);
    if (currentPage > numPages) {
      onPageChange(1);
    }
  };

  const onDocumentLoadError = (error: Error) => {
    setError(error.message);
    setLoading(false);
    console.error('PDF load error:', error);
  };

  useEffect(() => {
    if (currentPage && numPages) {
      const pageElement = document.getElementById(`page-${currentPage}`);
      if (pageElement) {
        pageElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [currentPage, numPages]);

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    const total = numPages || totalPages;
    if (currentPage < total) {
      onPageChange(currentPage + 1);
    }
  };

  const handlePageInputChange = (value: string) => {
    const page = parseInt(value);
    const total = numPages || totalPages;
    if (page >= 1 && page <= total) {
      onPageChange(page);
    }
  };

  if (error) {
    return (
      <div className={`flex items-center justify-center h-full ${className}`}>
        <Alert variant="error" title="Error loading PDF">
          <p>{error}</p>
          <p className="mt-2 text-sm">Please try uploading the file again.</p>
        </Alert>
      </div>
    );
  }

  return (
    <div className={`flex flex-col h-full ${className}`}>
      <div className="p-2 sm:p-3 md:p-4 border-b border-gray-200/50 bg-gradient-to-r from-white to-gray-50 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-0 shadow-sm">
        <Button
          variant="secondary"
          size="sm"
          onClick={goToPreviousPage}
          disabled={currentPage <= 1 || loading}
          className="w-full sm:w-auto order-2 sm:order-1"
        >
          <span className="hidden sm:inline">Previous</span>
          <span className="sm:hidden">← Prev</span>
        </Button>

        <div className="flex items-center gap-2 sm:gap-4 order-1 sm:order-2">
          <span className="text-xs sm:text-sm text-gray-600 font-medium">
            Page {currentPage} of {numPages || totalPages || '...'}
          </span>
          <Input
            type="number"
            min="1"
            max={numPages || totalPages || 1}
            value={currentPage}
            onChange={(e) => handlePageInputChange(e.target.value)}
            disabled={loading}
            className="w-16 sm:w-20 text-center text-xs sm:text-sm"
          />
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={goToNextPage}
          disabled={currentPage >= (numPages || totalPages) || loading}
          className="w-full sm:w-auto order-3"
        >
          <span className="hidden sm:inline">Next</span>
          <span className="sm:hidden">Next →</span>
        </Button>
      </div>

      <div className="flex-1 overflow-auto bg-gradient-to-br from-gray-50 to-gray-100 p-2 sm:p-4 smooth-scroll">
        <div className="flex justify-center">
          <Document
            file={url}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading={
              <div className="flex items-center justify-center h-full min-h-[400px]">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600 mx-auto mb-4"></div>
                  <p className="text-gray-600 font-medium">Loading PDF...</p>
                </div>
              </div>
            }
          >
            {numPages &&
              Array.from(new Array(numPages), (_el, index) => (
                <div
                  key={`page-${index + 1}`}
                  id={`page-${index + 1}`}
                  className={`mb-4 sm:mb-6 transition-all duration-300 ${
                    currentPage === index + 1 
                      ? 'ring-2 ring-indigo-500 shadow-lg scale-[1.01]' 
                      : 'hover:shadow-md'
                  }`}
                >
                  <Page
                    pageNumber={index + 1}
                    width={typeof window !== 'undefined' && window.innerWidth < 640 
                      ? Math.min(APP_CONFIG.defaultPageSize, window.innerWidth - 32)
                      : APP_CONFIG.defaultPageSize
                    }
                    renderTextLayer={true}
                    renderAnnotationLayer={true}
                    className="shadow-lg rounded"
                  />
                </div>
              ))}
          </Document>
        </div>
      </div>
    </div>
  );
};

