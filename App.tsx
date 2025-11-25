import React, { useState, useEffect } from 'react';
import { Restaurant, Coordinates, SortOption } from './types';
import { fetchRestaurants } from './services/api';
import RestaurantCard from './components/RestaurantCard';
import SortFilterBar from './components/SortFilterBar';
import { MapPinIcon, NavigationIcon } from './components/Icons';

function App() {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<Coordinates | null>(null);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [sortOption, setSortOption] = useState<SortOption>(SortOption.PRICE_ASC);
  const [retryCount, setRetryCount] = useState(0);

  // 1. Get User Location
  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Seu navegador não suporta geolocalização.");
      setLoading(false);
      return;
    }

    const handleSuccess = (position: GeolocationPosition) => {
      setLocation({
        lat: position.coords.latitude,
        lng: position.coords.longitude
      });
    };

    const handleError = (error: GeolocationPositionError) => {
      console.error(error);
      setError("Precisamos da sua localização para encontrar ofertas próximas.");
      setLoading(false);
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    });
  }, [retryCount]);

  // 2. Fetch Data when Location changes or Sort changes
  useEffect(() => {
    if (!location) return;

    const loadData = async () => {
      setLoading(true);
      try {
        const data = await fetchRestaurants(location, sortOption);
        setRestaurants(data);
        setError(null);
      } catch (err) {
        setError("Erro ao carregar restaurantes. Tente novamente.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [location, sortOption]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryCount(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white">
                <span className="font-bold text-lg">$</span>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-gray-900">
              Economiza<span className="text-green-600">Food</span>
            </h1>
          </div>
          {location && (
            <div className="hidden sm:flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
               <NavigationIcon className="w-3 h-3 text-green-600" />
               <span>Próximo a sua localização atual</span>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-12">
        {error ? (
          // Error State
          <div className="flex flex-col items-center justify-center h-[60vh] px-4 text-center">
             <div className="bg-red-50 p-4 rounded-full mb-4">
                <MapPinIcon className="w-8 h-8 text-red-500" />
             </div>
             <h2 className="text-xl font-bold text-gray-900 mb-2">Ops! Algo deu errado.</h2>
             <p className="text-gray-600 mb-6 max-w-md">{error}</p>
             <button 
               onClick={handleRetry}
               className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-full transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
             >
               Tentar Novamente
             </button>
          </div>
        ) : loading && !restaurants.length ? (
          // Initial Loading State
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="animate-pulse space-y-8">
               <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                 {[1,2,3,4,5,6].map(i => (
                   <div key={i} className="bg-white rounded-2xl h-80 p-4 shadow-sm border border-gray-100">
                      <div className="h-40 bg-gray-200 rounded-xl mb-4"></div>
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        ) : (
          // Success State
          <>
            <SortFilterBar 
                currentSort={sortOption} 
                onSortChange={setSortOption} 
                totalResults={restaurants.length}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {!location && !loading && (
                 <div className="text-center py-12">
                    <p>Aguardando permissão de localização...</p>
                 </div>
              )}

              {location && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
                  {restaurants.map((rest) => (
                    <RestaurantCard key={rest.id} data={rest} />
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>
      
      {/* Mobile Location Status (Footer) */}
      {location && (
        <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 text-center text-xs text-gray-500 z-10">
          📍 Usando sua localização atual
        </div>
      )}
    </div>
  );
}

export default App;