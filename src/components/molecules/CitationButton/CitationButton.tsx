import { Button } from '../../atoms';
import type { Citation } from '../../../types/index';

export interface CitationButtonProps {
  citation: Citation;
  onClick: (page: number) => void;
  className?: string;
}

export const CitationButton = ({ citation, onClick, className = '' }: CitationButtonProps) => {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onClick(citation.page)}
      className={`
        bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200
        hover:border-indigo-300 shadow-sm hover:shadow transition-all duration-200
        ${className}
      `}
    >
      📄 Page {citation.page}
    </Button>
  );
};

