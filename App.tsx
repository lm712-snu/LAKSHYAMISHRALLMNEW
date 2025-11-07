
import React, { useState, useCallback } from 'react';
import { SaltInfo } from './types';
import { fetchSaltInfo } from './services/geminiService';
import SearchForm from './components/SearchForm';
import ResultsDisplay from './components/ResultsDisplay';
import Spinner from './components/Spinner';
import Disclaimer from './components/Disclaimer';

const App: React.FC = () => {
  const [query, setQuery] = useState<string>('magnesium sulfate');
  const [saltData, setSaltData] = useState<SaltInfo | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setError('Please enter a salt name.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setSaltData(null);

    try {
      const data = await fetchSaltInfo(searchQuery);
      setSaltData(data);
    } catch (err) {
      setError(err instanceof Error ? `Failed to fetch data: ${err.message}` : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const handleExampleSearch = () => {
    setQuery('magnesium sulfate');
    handleSearch('magnesium sulfate');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <svg className="w-8 h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">MediSalt<span className="text-cyan-600">AI</span></h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-3xl mx-auto text-center">
            <p className="mt-2 text-lg text-slate-600">
                An AI-powered knowledge engine for medicinal salts. Enter a salt name below to get structured, sourced information.
            </p>
        </div>
        
        <div className="max-w-2xl mx-auto mt-8">
          <SearchForm
            query={query}
            setQuery={setQuery}
            onSearch={handleSearch}
            isLoading={isLoading}
          />
        </div>
        
        <div className="mt-8 max-w-4xl mx-auto">
          {isLoading && <Spinner />}
          {error && <div className="text-center p-4 bg-red-100 text-red-700 rounded-lg">{error}</div>}
          {!isLoading && !error && !saltData && (
             <div className="text-center text-slate-500 py-16">
                 <p>No data to display. Start by searching for a medicinal salt.</p>
                  <button 
                    onClick={handleExampleSearch} 
                    className="mt-4 px-4 py-2 bg-cyan-600 text-white rounded-md hover:bg-cyan-700 transition-colors">
                      Try "magnesium sulfate"
                  </button>
              </div>
          )}
          {saltData && <ResultsDisplay data={saltData} />}
        </div>
      </main>
      
      <footer className="py-6 mt-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Disclaimer />
        </div>
      </footer>
    </div>
  );
};

export default App;
