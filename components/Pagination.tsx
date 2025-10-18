
import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center space-x-4 mt-12">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center space-x-2 px-4 py-2 bg-brand-secondary rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand-accent transition-colors"
      >
        <ChevronLeft size={20} />
        <span>Previous</span>
      </button>
      <span className="text-brand-text-secondary">
        Page {currentPage} of {totalPages}
      </span>
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center space-x-2 px-4 py-2 bg-brand-secondary rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand-accent transition-colors"
      >
        <span>Next</span>
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default Pagination;
