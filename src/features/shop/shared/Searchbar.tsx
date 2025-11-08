import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import React, { useEffect, useState } from "react";

interface SearchbarProps {
  onSearch: (value: string) => void;
}


const Searchbar: React.FC<SearchbarProps>  = ({onSearch}) => {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState(query);

useEffect(()=>{
 const timer = setTimeout(()=>{
setDebouncedQuery(query);
 },500);

 return ()=>clearTimeout(timer);
  }, [query]);

    useEffect(() => {
    onSearch(debouncedQuery.trim());
  }, [debouncedQuery, onSearch]);

  return (
    <div className="relative w-full max-w-md mx-auto">
      <Input
        type="search"
        placeholder="Search..."
        value={query}
        onChange={(e)=> setQuery(e.target.value)}
        className="pl-5 pr-12 py-3 rounded-full border border-primary/40 focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all duration-200"
      />
      <button
        className="absolute right-3 top-1/2 -translate-y-1/2 text-primary hover:bg-primary/10 p-2 rounded-full transition-colors duration-200"
        aria-label="Search"
      >
        <Search className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Searchbar;
