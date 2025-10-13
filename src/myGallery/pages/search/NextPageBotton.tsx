import React from 'react';
import type { GalleryType } from '../../components/interface/Interface';

interface NextPageButtonProps {
  gallery: GalleryType[];
  isFetching: boolean;
  page: number;
  setPage: (page: number) => void;
}

const NextPageButton: React.FC<NextPageButtonProps> = ({
  gallery,
  isFetching,
  setPage,
  page,
}) => {
  if (gallery.length === 0) return null;

  return (
    <button
      onClick={() => setPage(page + 1)}
      disabled={isFetching}
      className={`mt-15 mb-15 px-9 py-2 text-white text-lg font-medium rounded-2xl shadow transition 
        ${
          isFetching
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-blue-500 hover:bg-blue-600'
        }`}
    >
      {isFetching ? 'Loading...' : 'Load more'}
    </button>
  );
};

export default NextPageButton;
