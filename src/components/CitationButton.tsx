interface CitationButtonProps {
  page: number;
  onClick: () => void;
}

export default function CitationButton({ page, onClick }: CitationButtonProps) {
  return (
    <button
      onClick={onClick}
      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors text-sm font-medium"
    >
      Page {page}
    </button>
  );
}

