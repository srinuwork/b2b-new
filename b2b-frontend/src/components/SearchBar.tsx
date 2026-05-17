"use client";
import { Search } from "lucide-react";

interface SearchBarProps {
  search: string;
  setSearch: (value: string) => void;
}

export default function SearchBar({
  search,
  setSearch,
}: SearchBarProps) {
  return (
    <div className="relative group">
      <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
        <Search size={20} strokeWidth={2.5} />
      </div>
      <input
        type="text"
        placeholder="Search for premium products..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="w-full bg-muted border border-transparent rounded-2xl pl-14 pr-6 py-4 outline-none focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary text-foreground font-medium placeholder:text-muted-foreground/60 transition-all shadow-sm"
      />
    </div>
  );
}