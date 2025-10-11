import React from "react";

interface SearchSuggestionsProps {
  isFocused: boolean;
  searchQuery: string;
  onSelect: (suggestion: string) => void;
}

const SearchSuggestions: React.FC<SearchSuggestionsProps> = ({ isFocused, searchQuery, onSelect }) => {
  const categories = ["Nature", "Architecture", "Travel", "Food", "Animals"];

  if (!isFocused || searchQuery) return null;

  return (
    <div className="mt-4 flex flex-wrap gap-2 justify-center">
      <span className="text-sm text-gray-500 font-medium">Try searching:</span>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onPointerDown={() => onSelect(category)}
          className="px-4 py-1.5 text-sm rounded-full bg-gradient-to-r from-blue-50 to-purple-50
                     border border-blue-100 text-gray-700 font-medium
                     hover:from-blue-100 hover:to-purple-100 hover:border-blue-200
                     hover:scale-105 transition-all duration-200"
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default SearchSuggestions;
