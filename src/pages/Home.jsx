import React, { useState, useEffect } from 'react';
import SearchFilter from '../components/SearchFilter';
import CountryCard from '../components/CountryCard';

const Home = ({ isDarkMode }) => {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [region, setRegion] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    const fetchCountries = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name,cca3,flags,population,region,capital');
        if (!response.ok) throw new Error('Failed to fetch countries');
        const data = await response.json();
        setCountries(data);
        setFilteredCountries(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCountries();
  }, []);

  useEffect(() => {
    let result = countries;

    if (searchQuery) {
      result = result.filter((country) =>
        country.name.common.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (region) {
      // The REST Countries API uses 'Americas' but our dropdown maps to 'America'.
      const targetRegion = region === 'America' ? 'Americas' : region;
      result = result.filter((country) => country.region === targetRegion);
    }

    setFilteredCountries(result);
    setCurrentPage(1); // Reset to first page when search or filter changes
  }, [searchQuery, region, countries]);

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentCountries = filteredCountries.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredCountries.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="container mx-auto px-4 max-w-7xl">
      <SearchFilter
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        region={region}
        setRegion={setRegion}
      />

      {isLoading && <p className="text-center mt-10 text-text-color">Loading countries...</p>}
      {error && <p className="text-center mt-10 text-red-500">{error}</p>}

      {!isLoading && !error && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-7 pb-8 max-w-250 mx-auto">
            {currentCountries.map((country) => (
              <CountryCard key={country.cca3 || country.name.common} country={country} />
            ))}
            {filteredCountries.length === 0 && (
              <p className="col-span-full text-center text-text-color text-lg mt-10">
                No countries found matching your criteria.
              </p>
            )}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 pb-12 overflow-x-auto mx-auto max-w-250 px-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-lg bg-elements-color text-text-color shadow-sm disabled:opacity-50 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
              >
                Previous
              </button>
              
              <div className="flex gap-1">
                <span className="px-4 py-2 text-text-color">
                  Page {currentPage} of {totalPages}
                </span>
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-lg bg-elements-color text-text-color shadow-sm disabled:opacity-50 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
};

export default Home;
