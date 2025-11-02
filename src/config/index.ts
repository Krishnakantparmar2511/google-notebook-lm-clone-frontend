export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001';

export const APP_CONFIG = {
  maxFileSize: 50 * 1024 * 1024,
  allowedFileTypes: ['application/pdf'],
  defaultPageSize: 600,
  maxTokens: 500,
  temperature: 0.7,
} as const;

