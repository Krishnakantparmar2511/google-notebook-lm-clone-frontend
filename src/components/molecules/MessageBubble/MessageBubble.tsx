import { CitationButton } from '../CitationButton';
import type { ChatMessage, BaseComponentProps } from '../../../types/index';

export interface MessageBubbleProps extends BaseComponentProps {
  message: ChatMessage;
  onCitationClick?: (page: number) => void;
}

export const MessageBubble = ({
  message,
  onCitationClick,
  className = '',
}: MessageBubbleProps) => {
  const isUser = message.role === 'user';

  return (
    <div
      className={`
        flex ${isUser ? 'justify-end' : 'justify-start'} px-2
        ${className}
      `}
    >
      <div
        className={`
          max-w-[85%] sm:max-w-[75%] md:max-w-[70%] 
          rounded-2xl px-4 py-3 shadow-sm
          transition-all duration-200
          ${isUser 
            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-br-sm' 
            : 'bg-white text-gray-800 border border-gray-100 rounded-bl-sm shadow-md'
          }
        `}
      >
        <p className="whitespace-pre-wrap text-sm sm:text-base leading-relaxed">{message.content}</p>

        {message.citations && message.citations.length > 0 && onCitationClick && (
          <div className={`mt-3 pt-3 ${isUser ? 'border-t border-white/20' : 'border-t border-gray-200'} flex flex-wrap gap-2`}>
            {message.citations.map((citation, idx) => (
              <CitationButton
                key={idx}
                citation={citation}
                onClick={onCitationClick}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

