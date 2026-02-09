import React from 'react'

interface FilterTagProps {
  filterWord: string;
  onClick: (word: string) => void;
  isActive: boolean; // New prop
}

const FilterTag = ({ filterWord, onClick, isActive }: FilterTagProps) => {
  return (
    <button 
      onClick={() => onClick(filterWord)}
      className={`p-2 px-4 rounded-md transition-all duration-200 border ${
        isActive 
          ? 'bg-blue-600 text-white border-blue-700 shadow-sm' 
          : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
      }`}
    >
      {filterWord}
    </button>
  )
}

export default FilterTag;