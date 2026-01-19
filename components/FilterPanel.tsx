import React from 'react';
import { FilterState, Language } from '../types';
import { UI_TEXT, REGIONS } from '../constants';
import { Filter, X } from 'lucide-react';

interface FilterPanelProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  language: Language;
  onClear: () => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onChange, language, onClear }) => {
  const ui = UI_TEXT[language].filters;

  const handleChange = (key: keyof FilterState, value: any) => {
    onChange({ ...filters, [key]: value });
  };

  const isActive = filters.age !== '' || filters.gender !== 'All' || filters.incomeQuintile !== '' || filters.region !== '';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex items-center justify-between mb-4">
        <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800 uppercase tracking-wider">
          <Filter size={16} className="text-primary-600" />
          {ui.title}
        </h3>
        {isActive && (
          <button 
            onClick={onClear}
            className="text-xs text-slate-400 hover:text-red-500 flex items-center gap-1 transition-colors"
          >
            <X size={12} /> Clear
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Region Filter */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500">{ui.region}</label>
          <select
            value={filters.region}
            onChange={(e) => handleChange('region', e.target.value)}
            className="w-full px-4 py-3 sm:py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all appearance-none cursor-pointer"
          >
            <option value="">{ui.all}</option>
            {REGIONS.map((region) => (
              <option key={region.value} value={region.value}>
                {language === 'ko' ? region.labelKo : region.label}
              </option>
            ))}
          </select>
        </div>

        {/* Age Filter */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500">{ui.age}</label>
          <input
            type="number"
            value={filters.age}
            onChange={(e) => handleChange('age', e.target.value)}
            placeholder={ui.agePlaceholder}
            className="w-full px-4 py-3 sm:py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all"
            min="0"
            max="100"
          />
        </div>

        {/* Gender Filter */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500">{ui.gender}</label>
          <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-200">
            {['All', 'Male', 'Female'].map((option) => (
              <button
                key={option}
                onClick={() => handleChange('gender', option)}
                className={`flex-1 py-2 sm:py-1.5 text-xs font-medium rounded-md transition-all ${
                  filters.gender === option
                    ? 'bg-white text-primary-600 shadow-sm border border-slate-100'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {option === 'All' ? ui.all : option === 'Male' ? ui.male : ui.female}
              </button>
            ))}
          </div>
        </div>

        {/* Income Quintile Filter */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500">{ui.income}</label>
          <select
            value={filters.incomeQuintile}
            onChange={(e) => handleChange('incomeQuintile', e.target.value)}
            className="w-full px-4 py-3 sm:py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all appearance-none cursor-pointer"
          >
            <option value="">{ui.all}</option>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((q) => (
              <option key={q} value={q}>
                {q} {ui.quintile}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;