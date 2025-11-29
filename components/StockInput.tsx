import React, { useState } from 'react';
import { Search, Loader2, TrendingUp } from 'lucide-react';
import { AnalysisStatus } from '../types';

interface StockInputProps {
  onSearch: (symbol: string) => void;
  status: AnalysisStatus;
}

const StockInput: React.FC<StockInputProps> = ({ onSearch, status }) => {
  const [symbol, setSymbol] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (symbol.trim()) {
      onSearch(symbol);
    }
  };

  const isLoading = status === AnalysisStatus.LOADING;

  return (
    <div className="w-full max-w-2xl mx-auto mb-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-full mb-4 ring-1 ring-indigo-500/30">
          <TrendingUp className="w-8 h-8 text-indigo-400" />
        </div>
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-100 to-indigo-300 mb-2">
          Borsa Analiz Pro
        </h1>
        <p className="text-slate-400">
          Google Search verileriyle desteklenen yapay zeka tabanlı hisse senedi analiz asistanı
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          {isLoading ? (
            <Loader2 className="h-5 w-5 text-indigo-400 animate-spin" />
          ) : (
            <Search className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
          )}
        </div>
        <input
          type="text"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          disabled={isLoading}
          className="block w-full pl-12 pr-4 py-4 bg-slate-900 border border-slate-700 rounded-xl text-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all shadow-lg shadow-indigo-500/5"
          placeholder="Hisse sembolü girin (Örn: THYAO, GARAN, AAPL)..."
        />
        <button
          type="submit"
          disabled={!symbol.trim() || isLoading}
          className="absolute right-2 top-2 bottom-2 px-6 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Analiz Et
        </button>
      </form>
      
      <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm text-slate-500">
        <span>Popüler:</span>
        {['THYAO', 'GARAN', 'ASELS', 'EREGL', 'BTC', 'XU100'].map((s) => (
          <button
            key={s}
            onClick={() => {
              setSymbol(s);
              onSearch(s);
            }}
            disabled={isLoading}
            className="hover:text-indigo-400 transition-colors cursor-pointer"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StockInput;
