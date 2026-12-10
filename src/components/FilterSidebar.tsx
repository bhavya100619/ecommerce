import React from 'react';
import { Filter, RotateCcw, Star, Check } from 'lucide-react';
import { BookFormat, FilterOptions } from '../types';
import { CATEGORIES } from '../data/books';

interface FilterSidebarProps {
  filters: FilterOptions;
  setFilters: React.Dispatch<React.SetStateAction<FilterOptions>>;
  onReset: () => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

const FORMATS: (BookFormat | 'All')[] = ['All', 'Paperback', 'Hardcover', 'E-Book', 'Audiobook'];
const RATINGS = [
  { label: '4.5 & above', value: 4.5 },
  { label: '4.0 & above', value: 4.0 },
  { label: '3.5 & above', value: 3.5 },
];

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  setFilters,
  onReset,
  isOpenMobile = false,
  onCloseMobile,
}) => {
  const content = (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2 font-bold text-slate-900 text-base">
          <Filter className="w-4 h-4 text-indigo-600" />
          <span>Filter Books</span>
        </div>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-slate-500 hover:text-indigo-600 flex items-center gap-1 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset All
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-3">
          Genres & Categories
        </h4>
        <div className="space-y-1">
          {CATEGORIES.map((cat) => {
            const isSelected = filters.category === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, category: cat.name }))}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span>{cat.name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isSelected ? 'bg-indigo-200/70 text-indigo-900' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Format Filter */}
      <div className="pt-4 border-t border-slate-100">
        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-3">
          Book Format
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {FORMATS.map((fmt) => {
            const isSelected = filters.format === fmt;
            return (
              <button
                key={fmt}
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, format: fmt }))}
                className={`py-2 px-2.5 rounded-xl text-xs font-semibold border text-center transition-all ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {fmt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900">
            Price Range
          </h4>
          <span className="text-xs font-bold text-indigo-600">
            ${filters.priceRange[0]} - ${filters.priceRange[1]}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="60"
          step="5"
          value={filters.priceRange[1]}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              priceRange: [prev.priceRange[0], Number(e.target.value)],
            }))
          }
          className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 rounded-lg appearance-none"
        />
        <div className="flex justify-between text-[11px] text-slate-400 mt-1">
          <span>$0</span>
          <span>$30</span>
          <span>$60+</span>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="pt-4 border-t border-slate-100">
        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-2.5">
          Customer Rating
        </h4>
        <div className="space-y-1.5">
          {RATINGS.map((rate) => {
            const isSelected = filters.minRating === rate.value;
            return (
              <button
                key={rate.value}
                type="button"
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    minRating: isSelected ? 0 : rate.value,
                  }))
                }
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  isSelected ? 'bg-amber-50 text-amber-900 border border-amber-200' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{rate.label}</span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-amber-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* In-Stock Toggle */}
      <div className="pt-4 border-t border-slate-100">
        <label className="flex items-center justify-between cursor-pointer group">
          <span className="text-xs font-semibold text-slate-700 group-hover:text-slate-900">
            In-Stock Items Only
          </span>
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, inStockOnly: e.target.checked }))
            }
            className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded cursor-pointer"
          />
        </label>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm h-fit sticky top-28">
        {content}
      </aside>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full p-6 overflow-y-auto shadow-2xl animate-in slide-in-from-right duration-200">
            <div className="flex justify-end mb-2">
              <button
                onClick={onCloseMobile}
                className="text-slate-400 hover:text-slate-600 p-2 text-sm font-bold"
              >
                ✕ Close
              </button>
            </div>
            {content}
          </div>
        </div>
      )}
    </>
  );
};
