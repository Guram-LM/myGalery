import React from 'react';
import { Close } from '../../components/icones/Icones';
import { useTranslation } from 'react-i18next';

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  setIsFocused: (focused: boolean) => void;
  isFocused: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  setSearchQuery,
  setIsFocused,
  isFocused,
}) => {
  const handleClear = () => setSearchQuery('');
  const { t } = useTranslation();

  return (
    <div className="relative">
      <div className="absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none">
        <svg
          className={`w-6 h-6 transition-colors duration-300 ${isFocused ? 'text-blue-500' : 'text-gray-400'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      <input
        type="text"
        placeholder={t('input.placeholder')}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="w-full pl-16 pr-14 py-4 text-lg rounded-2xl border-2 border-gray-200
                   bg-white shadow-lg outline-none
                   transition-all duration-300
                   hover:border-gray-300 hover:shadow-xl
                   focus:border-blue-400 focus:shadow-2xl focus:scale-[1.02]
                   placeholder:text-gray-400"
      />

      {searchQuery && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-5 top-1/2 -translate-y-1/2
                     w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300
                     flex items-center justify-center
                     transition-all duration-200 hover:scale-110"
        >
          <Close />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
