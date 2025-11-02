export interface PDFDocument {
  pdfId: string;
  filename: string;
  totalPages: number;
  url: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: Array<{
    page: number;
    text: string;
  }>;
}

