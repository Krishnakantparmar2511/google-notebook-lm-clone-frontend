import { useState } from 'react';
import { MainLayout } from '../../templates';
import { PDFViewer, ChatInterface, UploadSection } from '../../organisms';
import { Button } from '../../atoms';
import type { PDFDocument } from '../../../types';

export const HomePage = () => {
  const [pdfDoc, setPdfDoc] = useState<PDFDocument | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const leftPanel = !pdfDoc ? (
    <UploadSection onUpload={setPdfDoc} />
  ) : (
    <>
      <div className="p-3 sm:p-4 border-b border-gray-200/50 bg-gradient-to-r from-indigo-50 to-purple-50 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 truncate flex-1 min-w-0">
            {pdfDoc.filename}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setPdfDoc(null);
              setCurrentPage(1);
            }}
            className="shrink-0"
          >
            <span className="hidden sm:inline">Upload New PDF</span>
            <span className="sm:hidden">New</span>
          </Button>
        </div>
      </div>
      <PDFViewer
        url={pdfDoc.url}
        totalPages={pdfDoc.totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </>
  );

  const rightPanel = (
    <>
      <div className="p-3 sm:p-4 md:p-5 border-b border-gray-200/50 bg-gradient-to-r from-indigo-50 to-purple-50 shadow-sm">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          PDF Chat Assistant
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          Ask questions about your PDF document
        </p>
      </div>
      <ChatInterface
        pdfId={pdfDoc?.pdfId}
        onCitationClick={(page) => setCurrentPage(page)}
      />
    </>
  );

  return <MainLayout leftPanel={leftPanel} rightPanel={rightPanel} />;
};

