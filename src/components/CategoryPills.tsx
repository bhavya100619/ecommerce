import React from 'react';
import {
  Sparkles,
  Cpu,
  Compass,
  Target,
  TrendingUp,
  BookOpen,
  Brain,
  UserCheck,
} from 'lucide-react';
import { BookCategory } from '../types';
import { CATEGORIES } from '../data/books';

interface CategoryPillsProps {
  selectedCategory: BookCategory;
  onSelectCategory: (category: BookCategory) => void;
}

const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case 'Sparkles':
      return <Sparkles className="w-4 h-4" />;
    case 'Cpu':
      return <Cpu className="w-4 h-4" />;
    case 'Compass':
      return <Compass className="w-4 h-4" />;
    case 'Target':
      return <Target className="w-4 h-4" />;
    case 'TrendingUp':
      return <TrendingUp className="w-4 h-4" />;
    case 'BookOpen':
      return <BookOpen className="w-4 h-4" />;
    case 'Brain':
      return <Brain className="w-4 h-4" />;
    case 'UserCheck':
      return <UserCheck className="w-4 h-4" />;
    default:
      return <BookOpen className="w-4 h-4" />;
  }
};

export const CategoryPills: React.FC<CategoryPillsProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div className="w-full overflow-x-auto pb-2 scrollbar-none">
      <div className="flex items-center gap-2.5 min-w-max">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.name;
          return (
            <button
              key={cat.name}
              onClick={() => onSelectCategory(cat.name)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-200 shadow-sm ${
                isSelected
                  ? 'bg-indigo-600 text-white shadow-indigo-500/20 shadow-md ring-2 ring-indigo-600 ring-offset-2'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              <span className={isSelected ? 'text-amber-300' : 'text-slate-500'}>
                {getCategoryIcon(cat.iconName)}
              </span>
              <span>{cat.name}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                  isSelected ? 'bg-indigo-700/60 text-indigo-100' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
