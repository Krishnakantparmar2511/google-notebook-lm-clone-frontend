import { useState, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.js',
  import.meta.url,
).toString();

interface PDFViewerProps {
  url: string;
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function PDFViewer({
  url,
  totalPages,
  currentPage,
  onPageChange,
}: PDFViewerProps) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setLoading(false);
    if (currentPage > numPages) {
      onPageChange(1);
    }
  }

  function onDocumentLoadError(error: Error) {
    setError(error.message);
    setLoading(false);
    console.error('PDF load error:', error);
  }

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

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center p-8">
          <p className="text-red-600 mb-4">Error loading PDF: {error}</p>
          <p className="text-sm text-gray-600">Please try uploading the file again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 bg-white flex items-center justify-between">
        <button
          onClick={goToPreviousPage}
          disabled={currentPage <= 1 || loading}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            Page {currentPage} of {numPages || totalPages || '...'}
          </span>
          <input
            type="number"
            min="1"
            max={numPages || totalPages || 1}
            value={currentPage}
            onChange={(e) => {
              const page = parseInt(e.target.value);
              const total = numPages || totalPages;
              if (page >= 1 && page <= total) {
                onPageChange(page);
              }
            }}
            className="w-20 px-2 py-1 border border-gray-300 rounded text-center"
            disabled={loading}
          />
        </div>
        <button
          onClick={goToNextPage}
          disabled={currentPage >= (numPages || totalPages) || loading}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>

      <div className="flex-1 overflow-auto bg-gray-100 p-4">
        <div className="flex justify-center">
          <Document
            file={url}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading={
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading PDF...</p>
                </div>
              </div>
            }
          >
            {numPages && Array.from(new Array(numPages), (_el, index) => (
              <div
                key={`page-${index + 1}`}
                id={`page-${index + 1}`}
                className={`mb-4 ${currentPage === index + 1 ? 'ring-2 ring-blue-500' : ''}`}
              >
                <Page
                  pageNumber={index + 1}
                  width={600}
                  renderTextLayer={true}
                  renderAnnotationLayer={true}
                />
              </div>
            ))}
          </Document>
        </div>
      </div>
    </div>
  );
}
