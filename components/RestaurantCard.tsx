import React from 'react';
import { Restaurant } from '../types';
import { formatCurrency, formatDistance } from '../utils/geoUtils';
import { MapPinIcon, StarIcon, UtensilsIcon } from './Icons';

interface Props {
  data: Restaurant;
}

const RestaurantCard: React.FC<Props> = ({ data }) => {
  return (
    <div className="group relative bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col h-full">
      {/* Image Section */}
      <div className="relative h-48 w-full overflow-hidden">
        <img 
          src={data.imageUrl} 
          alt={data.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold shadow-sm flex items-center gap-1 text-gray-700">
          <StarIcon className="w-3 h-3 text-yellow-500" fill />
          {data.rating.toFixed(1)} <span className="text-gray-400 font-normal">({data.reviewCount})</span>
        </div>
        {!data.isOpen && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Fechado Agora</span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-green-700 transition-colors">
              {data.name}
            </h3>
            <p className="text-xs text-gray-500 mt-1">{data.category}</p>
          </div>
        </div>

        {/* Featured Deal */}
        <div className="mt-3 p-3 bg-green-50 rounded-xl border border-green-100 flex-grow">
            <div className="flex items-start gap-2">
                <UtensilsIcon className="w-4 h-4 text-green-600 mt-1 shrink-0" />
                <div>
                    <p className="text-xs text-green-700 font-medium uppercase tracking-wide">Melhor oferta</p>
                    <p className="text-sm text-gray-700 leading-tight">{data.cheapestMealName}</p>
                </div>
            </div>
            <div className="mt-2 flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-green-700">{formatCurrency(data.cheapestMealPrice)}</span>
            </div>
        </div>

        {/* Footer Info */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <MapPinIcon className="w-4 h-4" />
            <span className="truncate max-w-[150px]">{formatDistance(data.distanceKm)}</span>
          </div>
          <button className="text-green-600 font-semibold text-xs hover:underline">
            Ver detalhes
          </button>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;