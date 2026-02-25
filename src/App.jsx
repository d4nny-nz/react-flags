import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import Header from './components/Header';
import Home from './pages/Home';
import CountryDetail from './pages/CountryDetail';
import './App.css';

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initialize theme based on user preference or previous setting
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode((prevMode) => {
      const newMode = !prevMode;
      if (newMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      return newMode;
    });
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen transition-colors duration-300  dark:bg-[linear-gradient(rgba(0,0,0,0.8),rgba(0,0,0,0.8)),url('/world-wall-map.jpg')] bg-[length:300%_auto] md:bg-[length:150%_auto] lg:bg-[length:120%_auto] animate-[pan-map_70s_ease-in-out_infinite] bg-fixed md:pt-10">
        <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
        
        <Routes>
          <Route path="/" element={<Home isDarkMode={isDarkMode} />} />
          <Route path="/country/:code" element={<CountryDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;