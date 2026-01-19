import React from 'react';
import { CATEGORIES } from '../constants';
import { BenefitCategory, Language } from '../types';
import * as Icons from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: BenefitCategory;
  onSelectCategory: (category: BenefitCategory) => void;
  language: Language;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ selectedCategory, onSelectCategory, language }) => {
  return (
    // Mobile: Grid layout (vertical scroll). Desktop: Flex row (horizontal scroll)
    <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-nowrap sm:overflow-x-auto sm:pb-4 sm:gap-3 sm:no-scrollbar sm:mask-linear-fade">
      {CATEGORIES.map((cat) => {
        // Dynamically get icon component
        const IconComponent = (Icons as any)[cat.icon] || Icons.HelpCircle;
        const isSelected = selectedCategory === cat.id;
        const label = language === 'ko' ? cat.labelKo : cat.label;

        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`
              flex items-center justify-center sm:justify-start gap-2 px-4 py-3 sm:px-5 sm:py-2.5 rounded-xl sm:rounded-full text-sm font-medium transition-all duration-200 border
              ${isSelected 
                ? 'bg-primary-600 text-white border-primary-600 shadow-md shadow-primary-200' 
                : 'bg-white text-slate-600 border-slate-200 hover:border-primary-300 hover:bg-primary-50'
              }
            `}
          >
            <IconComponent size={18} className={isSelected ? 'text-white' : 'text-slate-400'} />
            <span className="truncate">{label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;