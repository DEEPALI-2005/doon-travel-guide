export interface POI {
  id: string;
  name: string;
  city: string;
  lat: number;
  lon: number;
  category: string;
  avg_duration_min: number;
  typical_cost: number;
  tags: string[];
}

export const mockPOIs: POI[] = [
  { id: 'poi_001', name: "Robber's Cave", city: 'Dehradun', lat: 30.8853, lon: 78.0456, category: 'nature', avg_duration_min: 90, typical_cost: 150, tags: ['cave', 'adventure'] },
  { id: 'poi_002', name: 'Sahastradhara', city: 'Dehradun', lat: 30.8912, lon: 78.1123, category: 'nature', avg_duration_min: 120, typical_cost: 200, tags: ['springs', 'nature'] },
  { id: 'poi_003', name: 'Mindrolling Monastery', city: 'Dehradun', lat: 30.8765, lon: 78.0234, category: 'spiritual', avg_duration_min: 60, typical_cost: 50, tags: ['monastery', 'buddhist'] },
  { id: 'poi_004', name: 'Forest Research Institute', city: 'Dehradun', lat: 30.8678, lon: 77.9876, category: 'museum', avg_duration_min: 90, typical_cost: 100, tags: ['museum', 'heritage'] },
  { id: 'poi_005', name: 'Tapkeshwar Temple', city: 'Dehradun', lat: 30.8234, lon: 78.0567, category: 'spiritual', avg_duration_min: 45, typical_cost: 30, tags: ['temple', 'cave'] },
  { id: 'poi_006', name: 'Kempty Falls', city: 'Mussoorie', lat: 30.4567, lon: 78.0234, category: 'nature', avg_duration_min: 90, typical_cost: 200, tags: ['waterfall', 'tourist'] },
  { id: 'poi_007', name: 'Gun Hill', city: 'Mussoorie', lat: 30.4890, lon: 78.0567, category: 'viewpoint', avg_duration_min: 45, typical_cost: 150, tags: ['viewpoint', 'ropeway'] },
  { id: 'poi_008', name: 'Mall Road', city: 'Mussoorie', lat: 30.4567, lon: 78.0678, category: 'shopping', avg_duration_min: 90, typical_cost: 500, tags: ['shopping', 'food'] },
  { id: 'poi_009', name: 'Triveni Ghat', city: 'Rishikesh', lat: 30.0890, lon: 78.2890, category: 'spiritual', avg_duration_min: 60, typical_cost: 50, tags: ['ghat', 'ganga'] },
  { id: 'poi_010', name: 'Laxman Jhula', city: 'Rishikesh', lat: 30.1123, lon: 78.3012, category: 'landmark', avg_duration_min: 45, typical_cost: 30, tags: ['bridge', 'landmark'] },
  { id: 'poi_011', name: 'River Rafting Point', city: 'Rishikesh', lat: 30.1456, lon: 78.3456, category: 'adventure', avg_duration_min: 180, typical_cost: 1500, tags: ['rafting', 'adventure'] },
  { id: 'poi_012', name: 'Parmarth Niketan', city: 'Rishikesh', lat: 30.1012, lon: 78.2890, category: 'spiritual', avg_duration_min: 60, typical_cost: 100, tags: ['ashram', 'yoga'] },
];