import React, { useState } from 'react';
import StockInput from './components/StockInput';
import AnalysisView from './components/AnalysisView';
import { AnalysisStatus, StockAnalysisResult } from './types';
import { analyzeStock } from './services/geminiService';
import { Activity } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<StockAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (symbol: string) => {
    setStatus(AnalysisStatus.LOADING);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeStock(symbol);
      setResult(data);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError("Analiz sırasında bir hata oluştu. Lütfen sembolü kontrol edip tekrar deneyin veya daha sonra deneyin.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-white selection:bg-indigo-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-16">
        
        {/* Main Interface */}
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
          
          <StockInput onSearch={handleSearch} status={status} />

          {status === AnalysisStatus.ERROR && (
            <div className="w-full max-w-2xl p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-center animate-fade-in">
              {error}
            </div>
          )}

          {status === AnalysisStatus.LOADING && (
            <div className="text-center text-slate-400 animate-pulse mt-8">
              <Activity className="w-12 h-12 mx-auto mb-4 text-indigo-500 animate-bounce" />
              <p className="text-lg">Google Search üzerinden veriler taranıyor...</p>
              <p className="text-sm opacity-60">Fiyatlar, haberler ve teknik indikatörler analiz ediliyor</p>
            </div>
          )}

          {status === AnalysisStatus.SUCCESS && result && (
            <AnalysisView data={result} />
          )}

          {status === AnalysisStatus.IDLE && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full mt-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
               <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl text-center">
                  <div className="h-12 w-12 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                     <span className="text-2xl">💰</span>
                  </div>
                  <h3 className="font-semibold text-slate-200 mb-2">Alım/Satım Noktaları</h3>
                  <p className="text-sm text-slate-400">Yapay zeka ile hesaplanmış destek ve direnç seviyeleri.</p>
               </div>
               <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl text-center">
                  <div className="h-12 w-12 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                     <span className="text-2xl">📰</span>
                  </div>
                  <h3 className="font-semibold text-slate-200 mb-2">Güncel Haberler</h3>
                  <p className="text-sm text-slate-400">Google Search ile anlık haber ve duyuru taraması.</p>
               </div>
               <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl text-center">
                  <div className="h-12 w-12 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                     <span className="text-2xl">⚡</span>
                  </div>
                  <h3 className="font-semibold text-slate-200 mb-2">Hızlı Analiz</h3>
                  <p className="text-sm text-slate-400">Saniyeler içinde kapsamlı teknik ve temel özet.</p>
               </div>
            </div>
          )}
        </div>
      </div>
      
      <footer className="relative z-10 text-center py-6 text-slate-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Borsa Analiz Pro. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;
