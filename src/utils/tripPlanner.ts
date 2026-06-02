import { mockPOIs } from '../data/pois';
import { mockDB, Trip, TripItem } from '../context/AuthContext';

export async function createTrip(data: {
  city: string;
  start_date: string;
  end_date: string;
  daily_start_time: string;
  daily_end_time: string;
  budget_max: number;
}): Promise<Trip> {
  await new Promise(r => setTimeout(r, 500));
  
  const pois = mockPOIs.filter(p => p.city === data.city);
  const startDate = new Date(data.start_date);
  const endDate = new Date(data.end_date);
  const numDays = Math.max(1, Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1);
  
  const items: TripItem[] = [];
  let totalCost = 0;
  let totalTravel = 0;

  for (let day = 1; day <= numDays; day++) {
    const startHour = parseInt(data.daily_start_time.split(':')[0]);
    const endHour = parseInt(data.daily_end_time.split(':')[0]);
    let currentMinutes = startHour * 60;
    const dayEndMinutes = endHour * 60;
    
    const poisForDay = [...pois].sort(() => Math.random() - 0.5).slice(0, 3);
    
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

  const trip: Trip = {
    id: mockDB.tripIdCounter++,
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
  return trip;
}