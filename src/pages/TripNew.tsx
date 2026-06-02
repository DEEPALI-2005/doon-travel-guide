import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTrip } from '../utils/tripPlanner';

export function TripNew() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    city: 'Dehradun',
    start_date: '',
    end_date: '',
    daily_start_time: '09:00',
    daily_end_time: '18:00',
    budget_max: 5000,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const trip = await createTrip(formData);
      navigate(`/trip/${trip.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create trip');
    } finally {
      setIsLoading(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="text-2xl font-semibold text-slate-800 flex items-center gap-2">
            <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            Plan Your Trip
          </h2>
          <p className="text-sm text-slate-500 mt-1">Create a personalized itinerary</p>
        </div>
        <div className="px-6 py-4">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="p-3 text-sm text-red-600 bg-red-50 rounded-lg border border-red-200">{error}</div>}

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Destination City</label>
              <div className="grid grid-cols-3 gap-2">
                {['Dehradun', 'Mussoorie', 'Rishikesh'].map(city => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, city }))}
                    className={`p-3 rounded-lg border-2 text-center transition-all ${
                      formData.city === city ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Start Date</label>
                <input
                  type="date"
                  min={today}
                  value={formData.start_date}
                  onChange={(e) => setFormData(prev => ({ ...prev, start_date: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">End Date</label>
                <input
                  type="date"
                  min={formData.start_date || today}
                  value={formData.end_date}
                  onChange={(e) => setFormData(prev => ({ ...prev, end_date: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Day Start Time</label>
                <input
                  type="time"
                  value={formData.daily_start_time}
                  onChange={(e) => setFormData(prev => ({ ...prev, daily_start_time: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Day End Time</label>
                <input
                  type="time"
                  value={formData.daily_end_time}
                  onChange={(e) => setFormData(prev => ({ ...prev, daily_end_time: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Maximum Budget (₹)</label>
              <input
                type="number"
                min="500"
                step="100"
                value={formData.budget_max}
                onChange={(e) => setFormData(prev => ({ ...prev, budget_max: parseInt(e.target.value) || 5000 }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <button type="submit" disabled={isLoading} className="w-full px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition-colors">
              {isLoading ? 'Creating Itinerary...' : 'Create Itinerary'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}