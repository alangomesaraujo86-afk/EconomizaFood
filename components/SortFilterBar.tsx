import React from 'react';
import { SortOption } from '../types';
import { FilterIcon } from './Icons';

interface Props {
  currentSort: SortOption;
  onSortChange: (sort: SortOption) => void;
  totalResults: number;
}

const SortFilterBar: React.FC<Props> = ({ currentSort, onSortChange, totalResults }) => {
  return (
    <div className="sticky top-0 z-10 bg-gray-50/95 backdrop-blur-md py-4 border-b border-gray-200 mb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        
        <div className="flex items-center gap-2">
           <span className="text-gray-600 font-medium text-sm">
             Encontramos <strong className="text-gray-900">{totalResults}</strong> opções próximas
           </span>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <div className="flex items-center gap-2 text-sm text-gray-500 whitespace-nowrap">
            <FilterIcon className="w-4 h-4" />
            <span>Ordenar por:</span>
          </div>
          
          <select 
            value={currentSort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block p-2.5 outline-none shadow-sm cursor-pointer hover:border-green-400 transition-colors"
          >
            <option value={SortOption.PRICE_ASC}>💰 Menor Preço</option>
            <option value={SortOption.DISTANCE_ASC}>📍 Mais Próximos</option>
            <option value={SortOption.RATING_DESC}>⭐ Melhor Avaliação</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default SortFilterBar;