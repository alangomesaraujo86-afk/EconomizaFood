import { Restaurant, Coordinates, SortOption } from '../types';
import { calculateDistance } from '../utils/geoUtils';

// Mock data generator helper
const generateMockRestaurants = (userLat: number, userLng: number): Restaurant[] => {
  const prefixes = ["Cantina", "Restaurante", "Bistrô", "Lanchonete", "Boteco", "Sabor", "Delícias", "Espaço"];
  const suffixes = ["da Vovó", "do Zé", "Gourmet", "Express", "Popular", "Mineiro", "Nordestino", "Universitário"];
  const meals = ["Prato Feito (PF)", "Marmita Executiva", "Strogonoff Frango", "Baião de Dois", "Feijoada Mini", "Macarrão Bolonhesa", "Frango Grelhado"];
  
  const data: Restaurant[] = [];

  for (let i = 0; i < 20; i++) {
    // Randomize location near user (within ~5km)
    // 1 deg lat ~ 110km. 0.045 ~ 5km
    const latOffset = (Math.random() - 0.5) * 0.08; 
    const lngOffset = (Math.random() - 0.5) * 0.08;
    
    const restLat = userLat + latOffset;
    const restLng = userLng + lngOffset;

    const dist = calculateDistance({ lat: userLat, lng: userLng }, { lat: restLat, lng: restLng });

    // Price simulation: Random between 12.00 and 45.00
    const price = 12 + Math.random() * 33;
    
    data.push({
      id: `rest-${i}`,
      name: `${prefixes[Math.floor(Math.random() * prefixes.length)]} ${suffixes[Math.floor(Math.random() * suffixes.length)]}`,
      category: "Brasileira",
      rating: 3.5 + Math.random() * 1.5,
      reviewCount: Math.floor(Math.random() * 500) + 10,
      distanceKm: dist,
      cheapestMealPrice: parseFloat(price.toFixed(2)),
      cheapestMealName: meals[Math.floor(Math.random() * meals.length)],
      imageUrl: `https://picsum.photos/400/300?random=${i}`,
      isOpen: Math.random() > 0.2, // 80% chance of being open
      address: `Rua das Flores, ${Math.floor(Math.random() * 1000)}, Centro`
    });
  }
  return data;
};

/**
 * Simulates a backend endpoint: /restaurantes?lat=XX&lng=YY
 */
export const fetchRestaurants = async (
  coords: Coordinates,
  sortBy: SortOption = SortOption.PRICE_ASC
): Promise<Restaurant[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  let restaurants = generateMockRestaurants(coords.lat, coords.lng);

  // Sorting Logic (Backend Logic)
  switch (sortBy) {
    case SortOption.PRICE_ASC:
      restaurants.sort((a, b) => a.cheapestMealPrice - b.cheapestMealPrice);
      break;
    case SortOption.DISTANCE_ASC:
      restaurants.sort((a, b) => a.distanceKm - b.distanceKm);
      break;
    case SortOption.RATING_DESC:
      restaurants.sort((a, b) => b.rating - a.rating);
      break;
  }

  return restaurants;
};