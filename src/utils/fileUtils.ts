import { APP_CONFIG } from '../config/index';

export const validatePDFFile = (file: File): { valid: boolean; error?: string } => {
  const allowedTypes: readonly string[] = APP_CONFIG.allowedFileTypes;
  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Only PDF files are allowed',
    };
  }

  if (file.size > APP_CONFIG.maxFileSize) {
    return {
      valid: false,
      error: `File size must be less than ${APP_CONFIG.maxFileSize / 1024 / 1024}MB`,
    };
  }

  return { valid: true };
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};

