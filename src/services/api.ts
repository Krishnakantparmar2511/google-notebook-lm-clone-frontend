import axios, { AxiosError } from 'axios';
import { API_BASE_URL } from '../config';
import type { UploadResponse, ChatResponse, ApiError } from '../types/index';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiError>) => {
    if (error.response?.data?.error) {
      return Promise.reject(new Error(error.response.data.error));
    }
    return Promise.reject(error);
  }
);

export const uploadService = {
  uploadPDF: async (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append('pdf', file);

    const response = await apiClient.post<UploadResponse>('/api/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return {
      ...response.data,
      url: `${API_BASE_URL}${response.data.url}`,
    };
  },

  getPDFInfo: async (pdfId: string): Promise<UploadResponse> => {
    const response = await apiClient.get<UploadResponse>(`/api/upload/${pdfId}`);
    return response.data;
  },
};

export const chatService = {
  sendMessage: async (
    pdfId: string,
    message: string,
    conversationHistory: Array<{ role: string; content: string }> = []
  ): Promise<ChatResponse> => {
    const response = await apiClient.post<ChatResponse>(`/api/chat/${pdfId}`, {
      message,
      conversationHistory,
    });
    return response.data;
  },
};

export const healthService = {
  check: async (): Promise<{ status: string }> => {
    const response = await apiClient.get<{ status: string }>('/api/health');
    return response.data;
  },
};

export default apiClient;

