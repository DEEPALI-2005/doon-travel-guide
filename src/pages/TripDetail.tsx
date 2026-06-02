import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockDB, Trip, TripItem } from '../context/AuthContext';

export function TripDetail() {
  const { id } = useParams<{ id: string }>();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(0);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      const foundTrip = mockDB.trips.find(t => t.id === parseInt(id || '0'));
      setTrip(foundTrip || null);
      setIsLoading(false);
    }, 300);
  }, [id]);

  if (isLoading) {
    return <div className="text-center py-12 text-slate-500">Loading trip details...</div>;
  }

  if (!trip) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600 mb-4">Trip not found</p>
        <Link to="/dashboard" className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200">Back to Dashboard</Link>
      </div>
    );
  }

  const groupedItems = trip.items.reduce((acc, item) => {
    if (!acc[item.day_index]) acc[item.day_index] = [];
    acc[item.day_index].push(item);
    return acc;
  }, {} as Record<number, TripItem[]>);

  const handleFeedbackSubmit = () => {
    if (rating > 0) {
      setFeedbackSubmitted(true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/dashboard" className="px-3 py-2 text-slate-600 hover:text-slate-800">← Back</Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-slate-800">{trip.title}</h1>
          <div className="flex items-center gap-4 mt-1 text-sm text-slate-600">
            <span>📍 {trip.city}</span>
            <span>📅 {trip.start_date} - {trip.end_date}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-slate-600">Total Cost</div>
          <div className="text-xl font-bold text-emerald-600">₹{trip.total_cost}</div>
        </div>
      </div>

      <div className="space-y-6">
        {Object.entries(groupedItems).map(([day, items]) => (
          <div key={day} className="bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 rounded-t-xl">
              <h3 className="text-lg font-semibold text-slate-800">Day {day}</h3>
            </div>
            <div className="divide-y divide-slate-100">
              {items.sort((a, b) => a.slot_index - b.slot_index).map((item, idx) => (
                <div key={item.id} className="p-4 flex items-start gap-4">
                  <div className="text-sm text-slate-500 w-20 shrink-0">
                    {item.start_time.slice(0, 5)} - {item.end_time.slice(0, 5)}
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    {idx < items.length - 1 && <div className="w-0.5 h-8 bg-slate-200" />}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-slate-800">{item.poi_name}</div>
                    <div className="flex items-center gap-4 mt-1 text-sm text-slate-500">
                      {item.travel_min_from_prev > 0 && <span>🚗 {item.travel_min_from_prev} min travel</span>}
                      <span>💰 ₹{item.cost_est}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="px-6 py-3 border-b border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800">Trip Feedback</h3>
        </div>
        <div className="px-6 py-4">
          {feedbackSubmitted ? (
            <div className="text-center py-4 text-emerald-600">⭐ Thank you for your feedback!</div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Rating</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button key={star} type="button" onClick={() => setRating(star)} className="text-2xl">
                      {star <= rating ? '⭐' : '☆'}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Comments</label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  rows={3}
                  placeholder="How was your trip?"
                />
              </div>
              <button
                onClick={handleFeedbackSubmit}
                disabled={rating === 0}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition-colors"
              >
                Submit Feedback
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}