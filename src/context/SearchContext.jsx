import { createContext, useContext, useMemo, useState } from "react";

const initialPropertySearchState = {
  results: [],
  type: "",
  hasSearched: false,
  location: [],
  propType: "",
  searchValue: "Property",
  subCategory: [],
};

const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [propertySearchState, setPropertySearchState] = useState(initialPropertySearchState);

  const value = useMemo(
    () => ({
      propertySearchState,
      setPropertySearchState,
      clearPropertySearchState: () => setPropertySearchState(initialPropertySearchState),
    }),
    [propertySearchState]
  );

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}

export function useSearchContext() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearchContext must be used within SearchProvider");
  }
  return context;
}
