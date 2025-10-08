
import React, { useState } from 'react';
import { generateText } from '../services/geminiService';

const Playground: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setError('Please enter a prompt.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResponse(null);
    
    const result = await generateText(prompt);
    
    if (result) {
      setResponse(result);
    } else {
      setError('Failed to get a response from the AI. Please try again later.');
    }
    setIsLoading(false);
  };
  
  return (
    <div className="pt-32 pb-20 bg-[#0a0b1e] min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white">AI Playground</h1>
          <p className="text-gray-400 mt-2">Experiment with the Gemini model. Ask anything you want!</p>
        </div>

        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-8">
          <form onSubmit={handleSubmit}>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., 'Write a short story about a robot who discovers music...' or 'Explain quantum computing in simple terms.'"
              className="w-full h-48 p-4 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-[#00f0ff] focus:outline-none transition-all"
              disabled={isLoading}
              aria-label="AI Prompt Input"
            ></textarea>
            <button
              type="submit"
              className="mt-4 w-full py-3 px-6 rounded-lg font-semibold transition-colors bg-[#00f0ff] text-black hover:bg-opacity-90 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </>
              ) : 'Generate Response'}
            </button>
          </form>
          {error && <p className="mt-4 text-center text-red-500">{error}</p>}
        </div>

        {(isLoading || response) && (
          <div className="mt-8 bg-gray-900/50 border border-gray-800 rounded-lg p-8 animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-4">AI Response</h2>
            {isLoading && !response && (
                 <div className="space-y-4">
                    <div className="bg-gray-800 h-4 rounded w-full animate-pulse"></div>
                    <div className="bg-gray-800 h-4 rounded w-5/6 animate-pulse"></div>
                    <div className="bg-gray-800 h-4 rounded w-full animate-pulse"></div>
                    <div className="bg-gray-800 h-4 rounded w-3/4 animate-pulse"></div>
                </div>
            )}
            {response && (
              <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{response}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Playground;
