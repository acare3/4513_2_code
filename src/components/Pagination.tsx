import type { FC } from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const handlePrevious = () => {
    onPageChange(Math.max(1, currentPage - 1));
  };

  const handleNext = () => {
    onPageChange(Math.min(totalPages, currentPage + 1));
  };

  return (
    <div className="flex items-center justify-between rounded-lg border border-base-200 bg-base-100 px-4 py-3 text-sm text-base-content">
      <button
        type="button"
        onClick={handlePrevious}
        disabled={currentPage === 1}
        className="btn btn-outline btn-sm rounded-full disabled:border-base-200 disabled:bg-base-200/50"
      >
        Previous
      </button>

      <span className="font-semibold">
        Page {currentPage} of {totalPages}
      </span>

      <button
        type="button"
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className="btn btn-outline btn-sm rounded-full disabled:border-base-200 disabled:bg-base-200/50"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
