import { useState, useCallback } from 'react';
import { uploadService } from '../services/api';
import type { PDFDocument } from '../types';

export const usePDF = () => {
  const [pdfDoc, setPdfDoc] = useState<PDFDocument | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadPDF = useCallback(async (file: File) => {
    setIsUploading(true);
    setError(null);

    try {
      const response = await uploadService.uploadPDF(file);
      const pdfDocument: PDFDocument = {
        pdfId: response.pdfId,
        filename: response.filename,
        totalPages: response.totalPages,
        url: response.url,
      };
      setPdfDoc(pdfDocument);
      return pdfDocument;
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to upload PDF';
      setError(errorMessage);
      throw err;
    } finally {
      setIsUploading(false);
    }
  }, []);

  const clearPDF = useCallback(() => {
    setPdfDoc(null);
    setError(null);
  }, []);

  return {
    pdfDoc,
    isUploading,
    error,
    uploadPDF,
    clearPDF,
  };
};

