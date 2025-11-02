import type { ReactNode } from 'react';

export interface PDFDocument {
  pdfId: string;
  filename: string;
  totalPages: number;
  url: string;
}

export interface PDFChunk {
  page: number;
  text: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: Citation[];
  timestamp?: Date;
}

export interface Citation {
  page: number;
  text: string;
}

export interface ChatResponse {
  response: string;
  citations: Citation[];
}

export interface UploadResponse {
  pdfId: string;
  filename: string;
  totalPages: number;
  url: string;
}

export interface ApiError {
  error: string;
  type?: string;
}

export interface BaseComponentProps {
  className?: string;
  children?: ReactNode;
}

