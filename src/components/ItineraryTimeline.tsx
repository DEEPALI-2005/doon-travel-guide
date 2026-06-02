import { Clock, MapPin } from 'lucide-react';

interface TripItem {
  id: number;
  poi_id: string;
  poi_name: string;
  day_index: number;
  start_time: string;
  end_time: string;
  travel_min_from_prev: number;
  cost_est: number;
}

interface Props {
  itemsByDay: Record<number, TripItem[]>;
}

export default function ItineraryTimeline({ itemsByDay }: Props) {
  const days = Object.keys(itemsByDay).sort((a, b) => Number(a) - Number(b));

  if (days.length === 0) {
    return <p className="text-slate-500 text-center py-4">No items scheduled</p>;
  }

  return (
    <div className="space-y-6">
      {days.map((day) => (
        <div key={day}>
          <h3 className="font-medium text-slate-800 mb-3">Day {day}</h3>
          <div className="space-y-3">
            {itemsByDay[Number(day)].map((item, index) => (
              <div
                key={item.id}
                className="relative pl-6 pb-3 border-l-2 border-emerald-200 last:border-l-0"
              >
                {index > 0 && item.travel_min_from_prev > 0 && (
                  <div className="absolute left-0 top-0 -translate-x-1/2 bg-white px-2 text-xs text-slate-500">
                    {item.travel_min_from_prev} min travel
                  </div>
                )}
                <div className="bg-slate-50 rounded-lg p-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-emerald-500" />
                        <span className="font-medium text-slate-800">{item.poi_name}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-sm text-slate-500">
                        <Clock className="w-3 h-3" />
                        <span>
                          {item.start_time.slice(0, 5)} - {item.end_time.slice(0, 5)}
                        </span>
                      </div>
                    </div>
                    <div className="text-sm text-slate-600">₹{item.cost_est}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}