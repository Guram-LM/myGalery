import { useState } from "react";

interface SearchInputeProp {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}
const SearchInpute: React.FC<SearchInputeProp> = ({ searchQuery, setSearchQuery }) => {
  const [isFocused, setIsFocused] = useState(false);
  const handleClear = () => {
    setSearchQuery('');
  };
  return (
    <div className="w-full max-w-2xl mx-auto mt-8 mb-10 px-4">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
          Photo Gallery
        </h1>
        <p className="text-gray-600 text-lg">
          Discover stunning images from around the world
        </p>
      </div>
      <div className="relative group">
        {/* Search Icon */}
        <div className="absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg
            className={`w-6 h-6 transition-colors duration-300 ${
              isFocused ? 'text-blue-500' : 'text-gray-400'
            }`}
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
        {/* Input Field */}
        <input
          type="text"
          placeholder="Search beautiful photos..."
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
        {/* Clear Button */}
        {searchQuery && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-5 top-1/2 -translate-y-1/2
                       w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300
                       flex items-center justify-center
                       transition-all duration-200 hover:scale-110
                       group/clear"
            aria-label="Clear search"
          >
            <svg
              className="w-5 h-5 text-gray-600 group-hover/clear:text-gray-800 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
        {/* Animated Border Glow */}
        {isFocused && (
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-20 blur-xl -z-10 animate-pulse" />
        )}
      </div>
      {/* Search Suggestions Badge */}
      {isFocused && !searchQuery && (
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-sm text-gray-500 font-medium">Try searching:</span>
          {['Nature', 'Architecture', 'Travel', 'Food', 'Animals'].map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => setSearchQuery(suggestion)}
              className="px-4 py-1.5 text-sm rounded-full bg-gradient-to-r from-blue-50 to-purple-50
                         border border-blue-100 text-gray-700 font-medium
                         hover:from-blue-100 hover:to-purple-100 hover:border-blue-200
                         hover:scale-105 transition-all duration-200"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
export default SearchInpute



