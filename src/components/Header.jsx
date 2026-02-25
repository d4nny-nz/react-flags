import React from 'react';
import { Moon } from 'lucide-react';

const Header = ({ isDarkMode, toggleDarkMode }) => {
  return (
    <header className="sticky max-w-260 mx-auto top-0 w-full z-50 bg-elements-color/70 dark:bg-elements-color/60 backdrop-blur-lg border-b border-white/20 dark:border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_30px_rgba(255,255,255,0.02)] transition-all duration-300 rounded-2xl">
      <div className="container mx-auto px-6 py-3 md:py-4 flex justify-between items-center max-w-7xl">
        <h1 className="font-extrabold text-lg md:text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-500 dark:from-white dark:to-gray-400 drop-shadow-sm">
          Where in the world?
        </h1>
        <button
          onClick={toggleDarkMode}
          className="group flex items-center gap-2 font-semibold text-xs md:text-sm text-text-color bg-white/20 dark:bg-black/20 hover:bg-white/40 dark:hover:bg-black/40 px-4 py-2 rounded-full border border-white/30 dark:border-white/10 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
        >
          <Moon size={16} className={isDarkMode ? "fill-current" : "transition-transform group-hover:rotate-12 duration-300"} />
          Dark Mode
        </button>
      </div>
    </header>
  );
};

export default Header;
