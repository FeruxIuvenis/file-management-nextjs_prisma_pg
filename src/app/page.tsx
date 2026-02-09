"use client"

import { filterTags } from "../utils/constants";
import FilterTag from "../components/FilterTag";
import { useState } from "react";
import Link from "next/link";
import ImagesHomePage from "../components/image/ImagesHomePage";

export default function Home() {
  const [filters, setFilters] = useState<string[]>([]);

  const toggleFilter = (word: string) => {
    setFilters(prev => 
      prev.includes(word) 
        ? prev.filter(t => t !== word) 
        : [...prev, word]
    );
  }

  return (
    <div className="p-8 w-full min-h-screen bg-white">
      <h1 className="font-bold mb-6 text-gray-800 space-x-4">
        <span className="text-3xl">Image Gallery</span>
        <Link href="/upload-image">
          <button className="p-2 bg-gray-200 rounded-md text-md">
            Upload Image
          </button>
        </Link>
      </h1>
      
      <div className="flex items-center gap-4 mb-8">
        {/* The "isActive" check happens right here in the map */}
        <div className="flex flex-wrap gap-2">
          {filterTags.map((tag) => (
            <FilterTag 
              key={tag} 
              filterWord={tag} 
              onClick={toggleFilter}
              isActive={filters.includes(tag)} 
            />
          ))}
        </div>

        {/* Optional: Clear All button if filters are active */}
        {filters.length > 0 && (
          <button 
            onClick={() => setFilters([])}
            className="text-sm text-red-500 hover:underline ml-2"
          >
            Clear all
          </button>
        )}
      </div>
      <ImagesHomePage/>
    </div>
  );
}