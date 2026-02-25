import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

const CountryDetail = () => {
  const { code } = useParams();
  const [country, setCountry] = useState(null);
  const [borders, setBorders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountryDetail = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
        if (!response.ok) throw new Error('Failed to fetch country details');
        const data = await response.json();
        const countryData = data[0];
        setCountry(countryData);

        // Fetch border countries names if they exist
        if (countryData.borders && countryData.borders.length > 0) {
          const bordersResponse = await fetch(`https://restcountries.com/v3.1/alpha?codes=${countryData.borders.join(',')}&fields=name,cca3`);
          if (bordersResponse.ok) {
            const bordersData = await bordersResponse.json();
            setBorders(bordersData);
          }
        } else {
            setBorders([]);
        }

      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCountryDetail();
  }, [code]);

  if (isLoading) return <p className="text-center mt-20 text-text-color">Loading details...</p>;
  if (error) return <p className="text-center mt-20 text-red-500">{error}</p>;
  if (!country) return null;

  // Extract necessary data, handling missing fields gracefully
  const nativeNameObj = country.name.nativeName ? Object.values(country.name.nativeName)[0] : null;
  const nativeName = nativeNameObj ? nativeNameObj.common : country.name.common;
  const currencies = country.currencies ? Object.values(country.currencies).map(c => c.name).join(', ') : 'N/A';
  const languages = country.languages ? Object.values(country.languages).join(', ') : 'N/A';

  return (
    <main className="container mx-auto px-4 md:px-8 max-w-7xl py-10 md:py-20">
      <Link 
        to="/" 
        className="inline-flex items-center gap-2 bg-elements-color text-text-color px-8 py-2 rounded-lg shadow-md hover:scale-105 hover:shadow-lg transition-all mb-16 md:mb-20 cursor-pointer"
      >
        <ArrowLeft size={20} />
        Back
      </Link>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 lg:items-center">
        {/* Flag Image */}
        <div className="w-full lg:w-1/2">
          <img 
            src={country.flags.svg} 
            alt={`Flag of ${country.name.common}`}
            className="w-full h-auto max-h-96 object-cover shadow-md rounded-md"
          />
        </div>

        {/* Details Text */}
        <div className="w-full lg:w-1/2 text-text-color">
          <h1 className="text-3xl lg:text-4xl font-extrabold mb-8">{country.name.common}</h1>
          
          <div className="flex flex-col md:flex-row gap-8 md:gap-4 lg:gap-20 mb-12 lg:mb-16">
            <div className="flex flex-col gap-3">
              <p><span className="font-semibold">Native Name:</span> {nativeName}</p>
              <p><span className="font-semibold">Population:</span> {country.population.toLocaleString()}</p>
              <p><span className="font-semibold">Region:</span> {country.region}</p>
              <p><span className="font-semibold">Sub Region:</span> {country.subregion || 'N/A'}</p>
              <p><span className="font-semibold">Capital:</span> {country.capital?.[0] || 'N/A'}</p>
            </div>
            <div className="flex flex-col gap-3">
              <p><span className="font-semibold">Top Level Domain:</span> {country.tld?.[0] || 'N/A'}</p>
              <p><span className="font-semibold">Currencies:</span> {currencies}</p>
              <p><span className="font-semibold">Languages:</span> {languages}</p>
            </div>
          </div>

          {/* Border Countries */}
          {borders.length > 0 && (
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <span className="font-semibold md:whitespace-nowrap">Border Countries:</span>
              <div className="flex flex-wrap gap-3">
                {borders.map(border => (
                  <Link 
                    key={border.cca3}
                    to={`/country/${border.cca3}`}
                    className="bg-elements-color text-text-color px-6 py-1.5 rounded-sm shadow-sm text-sm hover:scale-105 hover:shadow-md transition-all cursor-pointer"
                  >
                    {border.name.common}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default CountryDetail;
