const API_BASE = 'http://localhost:8000';
const USE_MOCK = true;

// Mock POI data
const mockPOIs = [
  { id: 'poi_001', name: "Robber's Cave", city: 'Dehradun', lat: 30.8853, lon: 78.0456, category: 'nature', avg_duration_min: 90, typical_cost: 150, tags: ['cave', 'adventure', 'nature'] },
  { id: 'poi_002', name: 'Sahastradhara', city: 'Dehradun', lat: 30.8912, lon: 78.1123, category: 'nature', avg_duration_min: 120, typical_cost: 200, tags: ['springs', 'nature', 'relaxation'] },
  { id: 'poi_003', name: 'Mindrolling Monastery', city: 'Dehradun', lat: 30.8765, lon: 78.0234, category: 'spiritual', avg_duration_min: 60, typical_cost: 50, tags: ['monastery', 'buddhist', 'spiritual'] },
  { id: 'poi_004', name: 'Forest Research Institute', city: 'Dehradun', lat: 30.8678, lon: 77.9876, category: 'museum', avg_duration_min: 90, typical_cost: 100, tags: ['museum', 'heritage', 'nature'] },
  { id: 'poi_005', name: 'Tapkeshwar Temple', city: 'Dehradun', lat: 30.8234, lon: 78.0567, category: 'spiritual', avg_duration_min: 45, typical_cost: 30, tags: ['temple', 'cave', 'spiritual'] },
  { id: 'poi_006', name: 'Malsi Deer Park', city: 'Dehradun', lat: 30.9123, lon: 78.0897, category: 'nature', avg_duration_min: 60, typical_cost: 80, tags: ['wildlife', 'nature', 'kids'] },
  { id: 'poi_007', name: 'Clock Tower', city: 'Dehradun', lat: 30.8245, lon: 78.0345, category: 'landmark', avg_duration_min: 30, typical_cost: 0, tags: ['landmark', 'shopping', 'heritage'] },
  { id: 'poi_008', name: 'Paltan Bazaar', city: 'Dehradun', lat: 30.8256, lon: 78.0356, category: 'shopping', avg_duration_min: 60, typical_cost: 500, tags: ['market', 'shopping', 'local'] },
  { id: 'poi_009', name: 'Kempty Falls', city: 'Mussoorie', lat: 30.4567, lon: 78.0234, category: 'nature', avg_duration_min: 90, typical_cost: 200, tags: ['waterfall', 'tourist', 'nature'] },
  { id: 'poi_010', name: 'Gun Hill', city: 'Mussoorie', lat: 30.4890, lon: 78.0567, category: 'viewpoint', avg_duration_min: 45, typical_cost: 150, tags: ['viewpoint', 'ropeway', 'sunset'] },
  { id: 'poi_011', name: 'Mall Road', city: 'Mussoorie', lat: 30.4567, lon: 78.0678, category: 'shopping', avg_duration_min: 90, typical_cost: 500, tags: ['shopping', 'food', 'walking'] },
  { id: 'poi_012', name: 'Lal Tibba', city: 'Mussoorie', lat: 30.5123, lon: 78.0789, category: 'viewpoint', avg_duration_min: 30, typical_cost: 30, tags: ['viewpoint', 'highest', 'sunrise'] },
  { id: 'poi_013', name: 'Company Garden', city: 'Mussoorie', lat: 30.4678, lon: 78.0345, category: 'nature', avg_duration_min: 60, typical_cost: 100, tags: ['garden', 'flowers', 'kids'] },
  { id: 'poi_014', name: "Camel's Back Road", city: 'Mussoorie', lat: 30.4789, lon: 78.0567, category: 'nature', avg_duration_min: 60, typical_cost: 0, tags: ['walking', 'view', 'sunset'] },
  { id: 'poi_015', name: 'Triveni Ghat', city: 'Rishikesh', lat: 30.0890, lon: 78.2890, category: 'spiritual', avg_duration_min: 60, typical_cost: 50, tags: ['ghat', 'ganga', 'aarti'] },
  { id: 'poi_016', name: 'Laxman Jhula', city: 'Rishikesh', lat: 30.1123, lon: 78.3012, category: 'landmark', avg_duration_min: 45, typical_cost: 30, tags: ['bridge', 'landmark', 'view'] },
  { id: 'poi_017', name: 'Ram Jhula', city: 'Rishikesh', lat: 30.1012, lon: 78.2956, category: 'landmark', avg_duration_min: 45, typical_cost: 30, tags: ['bridge', 'landmark', 'ashrams'] },
  { id: 'poi_018', name: 'Beatles Ashram', city: 'Rishikesh', lat: 30.1234, lon: 78.3012, category: 'spiritual', avg_duration_min: 90, typical_cost: 250, tags: ['ashram', 'history', 'art'] },
  { id: 'poi_019', name: 'River Rafting Point', city: 'Rishikesh', lat: 30.1456, lon: 78.3456, category: 'adventure', avg_duration_min: 180, typical_cost: 1500, tags: ['rafting', 'adventure', 'thrill'] },
  { id: 'poi_020', name: 'Parmarth Niketan', city: 'Rishikesh', lat: 30.1012, lon: 78.2890, category: 'spiritual', avg_duration_min: 60, typical_cost: 100, tags: ['ashram', 'yoga', 'aarti'] },
];

// In-memory mock database
const mockDB = {
  users: [] as Array<{ id: number; email: string; password: string; full_name: string | null }>,
  trips: [] as Array<any>,
  tripIdCounter: 1,
  userIdCounter: 1,
};

// Mock API handlers
const mockApi = {
  async post(endpoint: string, data: any): Promise<any> {
    await new Promise(r => setTimeout(r, 500));

    if (endpoint === '/auth/register') {
      const existingUser = mockDB.users.find(u => u.email === data.email);
      if (existingUser) throw new Error('Email already registered');
      const user = { 
        id: mockDB.userIdCounter++, 
        email: data.email, 
        password: data.password, 
        full_name: data.full_name || null 
      };
      mockDB.users.push(user);
      return { id: user.id, email: user.email, full_name: user.full_name };
    }

    if (endpoint === '/auth/login') {
      const user = mockDB.users.find(u => u.email === data.email && u.password === data.password);
      if (!user) throw new Error('Invalid email or password');
      return { access_token: `mock_token_${user.id}`, refresh_token: `mock_refresh_${user.id}` };
    }

    if (endpoint === '/trips/plan') {
      const pois = mockPOIs.filter(p => p.city === data.city);
      
      const startDate = new Date(data.start_date);
      const endDate = new Date(data.end_date);
      const numDays = Math.max(1, Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1);
      
      const items: any[] = [];
      let totalCost = 0;
      let totalTravel = 0;

      for (let day = 1; day <= numDays; day++) {
        const startHour = parseInt(data.daily_start_time.split(':')[0]);
        const endHour = parseInt(data.daily_end_time.split(':')[0]);
        let currentMinutes = startHour * 60;
        const dayEndMinutes = endHour * 60;
        
        const poisForDay = [...pois].sort(() => Math.random() - 0.5).slice(0, 4);
        
        for (let i = 0; i < poisForDay.length; i++) {
          const poi = poisForDay[i];
          const travelMin = i === 0 ? 0 : Math.floor(Math.random() * 20) + 10;
          const startTime = currentMinutes + travelMin;
          const endTime = startTime + poi.avg_duration_min;

          if (endTime > dayEndMinutes) break;

          items.push({
            id: items.length + 1,
            poi_id: poi.id,
            poi_name: poi.name,
            day_index: day,
            slot_index: i,
            start_time: `${Math.floor(startTime / 60).toString().padStart(2, '0')}:${(startTime % 60).toString().padStart(2, '0')}:00`,
            end_time: `${Math.floor(endTime / 60).toString().padStart(2, '0')}:${(endTime % 60).toString().padStart(2, '0')}:00`,
            travel_min_from_prev: travelMin,
            cost_est: poi.typical_cost,
          });

          totalCost += poi.typical_cost;
          totalTravel += travelMin;
          currentMinutes = endTime + 30;
        }
      }

      const trip = {
        id: mockDB.tripIdCounter++,
        user_id: 1,
        title: `${data.city} Trip`,
        city: data.city,
        start_date: data.start_date,
        end_date: data.end_date,
        status: 'planned',
        total_cost: totalCost,
        total_travel_min: totalTravel,
        items,
      };

      mockDB.trips.push(trip);
      return { trip_id: trip.id };
    }

    if (endpoint.startsWith('/trips/') && endpoint.endsWith('/feedback')) {
      return { success: true };
    }

    return {};
  },

  async get(endpoint: string): Promise<any> {
    await new Promise(r => setTimeout(r, 300));

    if (endpoint === '/auth/me') {
      const token = localStorage.getItem('token');
      if (!token || !token.startsWith('mock_token_')) throw new Error('Not authenticated');
      const userId = parseInt(token.replace('mock_token_', ''));
      const user = mockDB.users.find(u => u.id === userId);
      if (!user) throw new Error('User not found');
      return { id: user.id, email: user.email, full_name: user.full_name };
    }

    if (endpoint === '/trips/history') {
      return mockDB.trips;
    }

    if (endpoint.startsWith('/trips/')) {
      const tripId = parseInt(endpoint.split('/')[2]);
      const trip = mockDB.trips.find(t => t.id === tripId);
      if (!trip) throw new Error('Trip not found');
      return trip;
    }

    return {};
  },
};

class ApiClient {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_BASE;
  }

  private getToken(): string | null {
    return localStorage.getItem('token');
  }

  async get<T>(endpoint: string): Promise<T> {
    if (USE_MOCK) {
      return mockApi.get(endpoint);
    }

    const token = this.getToken();
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'Request failed' }));
      throw new Error(error.detail || 'Request failed');
    }

    return response.json();
  }

  async post<T>(endpoint: string, data: unknown): Promise<T> {
    if (USE_MOCK) {
      return mockApi.post(endpoint, data);
    }

    const token = this.getToken();
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'Request failed' }));
      throw new Error(error.detail || 'Request failed');
    }

    return response.json();
  }
}

export const api = new ApiClient();