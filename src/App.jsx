// frontend/src/App.jsx
import React, { useState } from 'react';
import axios from 'axios';

// --- Reusable Preview Card Component ---
const PreviewCard = ({ data }) => {
  if (!data) return null;

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden flex flex-col sm:flex-row mt-6 animate-fadeIn">
      {data.image_url && (
        <div className="sm:w-1/3 flex-shrink-0">
          <img 
            src={data.image_url} 
            alt="Website preview" 
            className="w-full h-48 sm:h-full object-cover" 
            onError={(e) => { e.target.style.display = 'none'; /* Hide if image fails */ }}
          />
        </div>
      )}
      <div className="p-6 flex flex-col justify-center">
        <h3 className="text-xl font-bold text-white mb-2">{data.title || 'No Title Found'}</h3>
        <p className="text-gray-400 text-sm">{data.description || 'No Description Found'}</p>
      </div>
    </div>
  );
};

// --- Main App Component ---
function App() {
  const [url, setUrl] = useState('https://github.com'); // Default URL example
  const [metadata, setMetadata] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleExtract = async () => {
    if (!url) {
      setError('Please enter a URL.');
      return;
    }
    setIsLoading(true);
    setMetadata(null);
    setError('');

    try {
      // Make API call to your Python backend
    const response = await axios.post('https://metadata-extractor-demo-backend.onrender.com/scrape', { url });      setMetadata(response.data);
    } catch (err) {
      // Handle errors from the API or network issues
      if (err.response && err.response.data && err.response.data.detail) {
         setError(`Error: ${err.response.data.detail}`);
      } else {
         setError('Failed to connect to the server or invalid URL.');
      }
      console.error(err); // Log the full error for debugging
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Web Metadata Extractor</h1>
          <p className="text-gray-400">Enter a URL to fetch its title, description, and preview image.</p>
        </header>

        <main>
          {/* Input Field and Button */}
          <div className="flex items-center gap-3 bg-gray-800 border border-gray-700 rounded-lg p-2 shadow-inner">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="e.g., https://example.com"
              className="flex-grow bg-transparent text-gray-200 focus:outline-none px-2"
            />
            <button
              onClick={handleExtract}
              disabled={isLoading}
              className="bg-indigo-600 text-white font-bold py-2 px-5 rounded-md transition hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-wait flex-shrink-0"
            >
              {isLoading ? 'Extracting...' : 'Extract'}
            </button>
          </div>

          {/* Error Message Display */}
          {error && <p className="text-red-400 text-center mt-4">{error}</p>}
          
          {/* Results Preview Card */}
          {metadata && <PreviewCard data={metadata} />}
        </main>
        
        <footer className="text-center text-gray-600 text-sm mt-12">
           <p>Built by Kevin Bedon using Python (FastAPI, Beautiful Soup) and React.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;