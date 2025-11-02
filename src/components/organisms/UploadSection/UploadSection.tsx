import { FileInput } from '../../molecules';
import { Alert } from '../../atoms/Alert';
import { usePDF } from '../../../hooks/usePDF';
import type { BaseComponentProps } from '../../../types/index';

export interface UploadSectionProps extends BaseComponentProps {
  onUpload: (pdf: { pdfId: string; filename: string; totalPages: number; url: string }) => void;
}

export const UploadSection = ({ onUpload, className = '' }: UploadSectionProps) => {
  const { isUploading, error, uploadPDF } = usePDF();

  const handleFileSelect = async (file: File) => {
    try {
      const pdfDoc = await uploadPDF(file);
      onUpload(pdfDoc);
    } catch (err) {
    }
  };

  return (
    <div className={`flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto smooth-scroll ${className}`}>
      <div className="w-full">
        <FileInput
          onFileSelect={handleFileSelect}
          isLoading={isUploading}
        />
        {error && (
          <div className="mt-4 sm:mt-6 max-w-2xl mx-auto px-4 sm:px-6">
            <Alert variant="error" title="Upload Error">
              {error}
            </Alert>
          </div>
        )}
      </div>
    </div>
  );
};

