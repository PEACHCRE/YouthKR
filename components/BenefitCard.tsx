import React from 'react';
import { Benefit, Language } from '../types';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { UI_TEXT } from '../constants';

interface BenefitCardProps {
  benefit: Benefit;
  onClick: () => void;
  language: Language;
}

const BenefitCard: React.FC<BenefitCardProps> = ({ benefit, onClick, language }) => {
  const title = language === 'ko' ? (benefit.titleKo || benefit.title) : benefit.title;
  const description = language === 'ko' ? (benefit.descriptionKo || benefit.description) : benefit.description;
  const ui = UI_TEXT[language];

  return (
    <div 
      className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 flex flex-col h-full cursor-pointer transform hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={benefit.imageUrl} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="bg-white/90 backdrop-blur-sm text-primary-700 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            {benefit.category}
          </span>
          {benefit.isOfficial && (
            <span className="bg-green-100/90 backdrop-blur-sm text-green-700 text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
              <CheckCircle2 size={12} /> {ui.official}
            </span>
          )}
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-slate-800 mb-2 leading-tight group-hover:text-primary-600 transition-colors">
          {title}
        </h3>
        <p className="text-slate-500 text-sm mb-4 line-clamp-3 flex-1">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {benefit.tags.map((tag, idx) => (
            <span key={idx} className="bg-slate-50 text-slate-500 text-xs px-2 py-1 rounded-md border border-slate-100">
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex items-center text-primary-600 text-sm font-semibold mt-auto pt-4 border-t border-slate-50 group-hover:translate-x-1 transition-transform">
          {ui.viewDetails} <ArrowRight size={16} className="ml-1" />
        </div>
      </div>
    </div>
  );
};

export default BenefitCard;