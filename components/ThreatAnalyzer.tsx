
import React, { useState } from 'react';
import { analyzeThreat } from '../services/geminiService';
import type { ThreatAnalysis } from '../types';
import { CheckIcon } from './icons/CheckIcon';

const ThreatAnalyzer: React.FC = () => {
  const [description, setDescription] = useState('');
  const [analysis, setAnalysis] = useState<ThreatAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      setError('Please enter a description of the potential threat.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysis(null);
    
    const result = await analyzeThreat(description);
    
    if (result) {
      setAnalysis(result);
    } else {
      setError('Failed to analyze the threat. Please try again later.');
    }
    setIsLoading(false);
  };

  const getRiskColor = (level: ThreatAnalysis['riskLevel']) => {
    switch(level) {
        case 'Low': return 'text-green-400';
        case 'Medium': return 'text-yellow-400';
        case 'High': return 'text-orange-500';
        case 'Critical': return 'text-red-500';
        default: return 'text-gray-400';
    }
  };
  
  return (
    <div className="pt-32 pb-20 bg-[#0a0b1e] min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white">AI Threat Analyzer</h1>
          <p className="text-gray-400 mt-2">Describe a potential threat, and our AI will provide an instant analysis.</p>
        </div>

        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-8">
          <form onSubmit={handleSubmit}>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., 'I received an email from my bank asking for my password...' or 'A strange process named 'svchost.exe' is using a lot of CPU...'"
              className="w-full h-40 p-4 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-[#00f0ff] focus:outline-none transition-all"
              disabled={isLoading}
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
                  Analyzing...
                </>
              ) : 'Analyze Threat'}
            </button>
          </form>
          {error && <p className="mt-4 text-center text-red-500">{error}</p>}
        </div>

        {analysis && (
          <div className="mt-8 bg-gray-900/50 border border-gray-800 rounded-lg p-8 animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-4">Analysis Result</h2>
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-300">Risk Level</h3>
                <p className={`text-2xl font-bold ${getRiskColor(analysis.riskLevel)}`}>{analysis.riskLevel}</p>
            </div>
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-300">Summary</h3>
                <p className="text-gray-400">{analysis.summary}</p>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-gray-300">Recommendations</h3>
                <ul className="mt-2 space-y-3">
                    {analysis.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start">
                            <CheckIcon className="h-5 w-5 text-[#00f0ff] mr-3 mt-1 flex-shrink-0" />
                            <span className="text-gray-400">{rec}</span>
                        </li>
                    ))}
                </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ThreatAnalyzer;
