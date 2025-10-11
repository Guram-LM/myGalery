import React, { useState } from "react";
import SearchHeader from "./SearchHeader";
import SearchBar from "./SearchBar";
import SearchSuggestions from "./SearchSuggestions";

interface SearchInputeProp {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const SearchInpute: React.FC<SearchInputeProp> = ({ searchQuery, setSearchQuery }) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleSuggestionClick = (value: string) => {
    setSearchQuery(value);
    setIsFocused(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 mb-10 px-4">
      <SearchHeader />
      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        setIsFocused={setIsFocused}
        isFocused={isFocused}
      />
      <SearchSuggestions
        isFocused={isFocused}
        searchQuery={searchQuery}
        onSelect={handleSuggestionClick}
      />
    </div>
  );
};

export default SearchInpute;
