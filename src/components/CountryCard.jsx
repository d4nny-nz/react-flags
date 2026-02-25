import React from 'react';
import { Link } from 'react-router';

const CountryCard = ({ country }) => {
  return (
    <Link 
      to={`/country/${country.cca3}`} 
      className="group country-card"
    >
      {/* Shine effect overlay */}
      <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-[linear-gradient(110deg,transparent,45%,rgba(255,255,255,0.4),55%,transparent)] bg-[length:250%_100%] animate-[shine_2s_infinite]"></div>

      <div className="relative h-40 overflow-hidden z-0">
        <img
          src={country.flags.svg}
          alt={`Flag of ${country.name.common}`}
          className="w-full h-full object-cover border-b border-gray-100/50 dark:border-gray-800/50 transform group-hover:scale-110 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        {/* Subtle inner shadow on the image */}
        <div className="absolute inset-0 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_-10px_20px_rgba(0,0,0,0.4)] pointer-events-none"></div>
      </div>

      <div className="relative p-6 pt-2 z-0 bg-gradient-to-b from-transparent to-elements-color/50">
        <h2 className="font-semibold text-md md:text-lg text-text-color mb-2 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-purple-600 dark:group-hover:from-blue-400 dark:group-hover:to-purple-400 transition-all duration-300">
          {country.name.common}
        </h2>
        <div className="flex flex-col gap-1 text-xs text-text-color/90">
          <p className="flex items-center gap-2 transform group-hover:translate-x-1 transition-transform duration-300 delay-75">
            <span className="font-semibold text-text-color">Population:</span> 
            <span className="font-light">{country.population.toLocaleString()}</span>
          </p>
          <p className="flex items-center gap-2 transform group-hover:translate-x-1 transition-transform duration-300 delay-100">
            <span className="font-semibold text-text-color">Region:</span> 
            <span className="font-light">{country.region}</span>
          </p>
          <p className="flex items-center gap-2 transform group-hover:translate-x-1 transition-transform duration-300 delay-150">
            <span className="font-semibold text-text-color">Capital:</span> 
            <span className="font-light">{country.capital?.[0] || 'N/A'}</span>
          </p>
        </div>
      </div>
    </Link>
  );
};

export default CountryCard;
