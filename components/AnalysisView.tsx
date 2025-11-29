import React from 'react';
import { StockAnalysisResult } from '../types';
import { ExternalLink, Target, ShieldAlert, BookOpen, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface AnalysisViewProps {
  data: StockAnalysisResult;
}

const RecommendationBadge: React.FC<{ type: string }> = ({ type }) => {
  const badgeStyles: Record<string, string> = {
    'AL': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    'SAT': 'bg-red-500/10 text-red-400 border-red-500/20',
    'TUT': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    'NÖTR': 'bg-slate-500/10 text-slate-400 border-slate-500/20'
  };

  const styleClass = badgeStyles[type] || badgeStyles['NÖTR'];

  const icons: Record<string, React.ReactNode> = {
    'AL': <TrendingUp className="w-5 h-5 mr-2" />,
    'SAT': <TrendingDown className="w-5 h-5 mr-2" />,
    'TUT': <Minus className="w-5 h-5 mr-2" />,
    'NÖTR': <Minus className="w-5 h-5 mr-2" />
  };

  const icon = icons[type] || icons['NÖTR'];

  return (
    <div className={`inline-flex items-center px-4 py-2 rounded-lg border ${styleClass} font-bold text-lg`}>
      {icon}
      {type}
    </div>
  );
};

const AnalysisView: React.FC<AnalysisViewProps> = ({ data }) => {
  // Simple parser to separate the raw markdown-like text into sections for cleaner display if possible
  // Fallback to displaying full text if structure isn't perfect
  
  const renderContent = () => {
    // We'll treat the rawText as markdown-ish content
    // Splitting by double newlines for paragraphs
    return data.rawText.split('\n').map((line, idx) => {
      // Basic styling for our known headers from the prompt
      if (line.includes('GENEL TAVSİYE:')) return null; // Handled by badge
      if (line.includes('ÖZET:') || line.includes('ALIM NOKTALARI') || line.includes('SATIM NOKTALARI') || line.includes('RİSKLER')) {
         return <h3 key={idx} className="text-xl font-bold text-indigo-300 mt-6 mb-3">{line.replace(/\*\*/g, '')}</h3>;
      }
      if (line.trim().startsWith('-') || line.trim().startsWith('*')) {
        return <li key={idx} className="ml-4 text-slate-300 mb-1 list-disc">{line.replace(/^[-*]\s*/, '').replace(/\*\*/g, '')}</li>;
      }
      if (line.trim() === '') return <div key={idx} className="h-2"></div>;
      
      return <p key={idx} className="text-slate-300 mb-2 leading-relaxed">{line.replace(/\*\*/g, '')}</p>;
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
      {/* Header Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 mb-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-3 opacity-10">
          <Target className="w-64 h-64 text-indigo-500" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white mb-1">{data.symbol}</h2>
            <p className="text-slate-400 text-sm">Finansal Analiz Raporu</p>
          </div>
          <RecommendationBadge type={data.recommendation} />
        </div>

        <div className="mt-8 border-t border-slate-800 pt-6">
           <div className="prose prose-invert max-w-none">
              {renderContent()}
           </div>
        </div>
      </div>

      {/* Sources Card */}
      {data.sources.length > 0 && (
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 mb-12">
          <div className="flex items-center gap-2 mb-4 text-sm font-semibold text-slate-400 uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            Kaynaklar (Grounding)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {data.sources.map((source, index) => (
              <a
                key={index}
                href={source.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-3 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-indigo-500/50 transition-all group"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200 truncate group-hover:text-indigo-300 transition-colors">
                    {source.title}
                  </p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {new URL(source.uri).hostname}
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 ml-2 flex-shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="flex gap-3 p-4 rounded-lg bg-amber-500/5 border border-amber-500/10 text-amber-500/80 text-sm mb-12">
        <ShieldAlert className="w-5 h-5 flex-shrink-0" />
        <p>
          Yasal Uyarı: Bu uygulama yapay zeka tarafından oluşturulan analizler sunmaktadır. 
          Burada yer alan bilgiler yatırım tavsiyesi değildir. 
          Yatırım kararlarınızı vermeden önce lütfen lisanslı bir yatırım danışmanına başvurun.
        </p>
      </div>
    </div>
  );
};

export default AnalysisView;