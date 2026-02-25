import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown } from 'lucide-react';

const SearchFilter = ({ searchQuery, setSearchQuery, region, setRegion }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const regions = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-4 my-8 md:my-10 max-w-250 mx-auto text-sm md:text-base mt-10 md:mt-20">
      {/* Search Bar */}
      <div className="relative w-full md:max-w-md shadow-sm">
        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
          <Search size={20} className="text-input-color" />
        </div>
        <input
          type="text"
          placeholder="Search for a country..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-16 pr-4 py-4 bg-elements-color text-text-color placeholder-input-color rounded-lg focus:outline-none shadow-md transition-shadow"
        />
      </div>

      {/* Custom Region Filter Dropdown */}
      <div className="relative w-full md:w-52 shadow-sm" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-6 py-4 bg-elements-color text-text-color rounded-lg flex items-center justify-between focus:outline-none shadow-md transition-shadow cursor-pointer"
        >
          <span>{region ? region : "Filter by Region"}</span>
          <ChevronDown size={18} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Dropdown Menu */}
        <div 
          className={`absolute top-full left-0 w-full mt-2 py-2 bg-elements-color rounded-lg shadow-lg z-20 overflow-hidden transition-all duration-200 origin-top
          ${isOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}`}
        >
          <button
            onClick={() => { setRegion(''); setIsOpen(false); }}
            className={`w-full text-left px-6 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-text-color cursor-pointer ${!region ? 'font-bold' : ''}`}
          >
            All Regions
          </button>
          {regions.map((reg) => (
            <button
              key={reg}
              onClick={() => { setRegion(reg); setIsOpen(false); }}
              className={`w-full text-left px-6 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-text-color cursor-pointer ${region === reg ? 'font-bold' : ''}`}
            >
              {reg}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
