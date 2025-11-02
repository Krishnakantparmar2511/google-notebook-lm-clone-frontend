import { useState, KeyboardEvent } from 'react';
import { useChat } from '../../../hooks/useChat';
import { MessageBubble } from '../../molecules';
import { Button } from '../../atoms';
import type { BaseComponentProps } from '../../../types/index';

export interface ChatInterfaceProps extends BaseComponentProps {
  pdfId: string | undefined;
  onCitationClick: (page: number) => void;
}

export const ChatInterface = ({
  pdfId,
  onCitationClick,
  className = '',
}: ChatInterfaceProps) => {
  const [input, setInput] = useState('');
  const { messages, isLoading, sendMessage, messagesEndRef } = useChat(pdfId);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const message = input.trim();
    setInput('');
    await sendMessage(message);
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!pdfId) {
    return (
      <div className={`flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8 ${className}`}>
        <div className="text-center text-gray-500 max-w-sm">
          <div className="mb-4">
            <svg className="mx-auto h-16 w-16 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <p className="text-base sm:text-lg font-medium mb-2">No PDF loaded</p>
          <p className="text-sm text-gray-400">Upload a PDF to start chatting</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col h-full ${className}`}>
      <div className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 space-y-3 sm:space-y-4 smooth-scroll">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-8 sm:mt-12 px-4">
            <div className="mb-4">
              <svg className="mx-auto h-12 w-12 text-indigo-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <p className="text-base sm:text-lg font-medium mb-2">Start a conversation</p>
            <p className="text-sm text-gray-400">Ask questions about your PDF document</p>
          </div>
        )}

        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            onCitationClick={onCitationClick}
          />
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl px-4 py-3 shadow-sm">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-gray-200/50 p-3 sm:p-4 bg-white/50 backdrop-blur-sm sticky bottom-0">
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 max-w-6xl mx-auto">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask a question about the PDF..."
            className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none text-sm sm:text-base transition-all shadow-sm"
            rows={2}
            disabled={isLoading}
          />
          <Button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            isLoading={isLoading}
            className="shrink-0 w-full sm:w-auto"
          >
            <span className="hidden sm:inline">Send</span>
            <span className="sm:hidden">Send</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

