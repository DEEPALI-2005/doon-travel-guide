import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface TripFormData {
  city: string;
  start_date: string;
  end_date: string;
  daily_start_time: string;
  daily_end_time: string;
  interests: string[];
  budget_level: string;
  senior_friendly: boolean;
  avoid_trekking: boolean;
  indoor_only: boolean;
  veg_only: boolean;
}

interface TripFormProps {
  onSubmit: (data: TripFormData) => void;
  isLoading: boolean;
}

const CITIES = ['Dehradun', 'Mussoorie', 'Rishikesh'];
const INTERESTS = ['nature', 'spiritual', 'adventure', 'shopping', 'food', 'museum', 'wildlife', 'viewpoint'];
const BUDGET_LEVELS = ['budget', 'medium', 'luxury'];

export default function TripForm({ onSubmit, isLoading }: TripFormProps) {
  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];
  
  const [formData, setFormData] = useState<TripFormData>({
    city: 'Dehradun',
    start_date: today,
    end_date: today,
    daily_start_time: '09:00',
    daily_end_time: '18:00',
    interests: [],
    budget_level: 'medium',
    senior_friendly: false,
    avoid_trekking: false,
    indoor_only: false,
    veg_only: false,
  });

  const handleInterestToggle = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label>City</Label>
        <div className="flex gap-2 flex-wrap">
          {CITIES.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => setFormData((prev) => ({ ...prev, city }))}
              className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                formData.city === city
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="start_date">Start Date</Label>
          <Input
            id="start_date"
            type="date"
            value={formData.start_date}
            min={today}
            onChange={(e) => setFormData((prev) => ({ ...prev, start_date: e.target.value }))}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="end_date">End Date</Label>
          <Input
            id="end_date"
            type="date"
            value={formData.end_date}
            min={formData.start_date}
            onChange={(e) => setFormData((prev) => ({ ...prev, end_date: e.target.value }))}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="daily_start_time">Daily Start Time</Label>
          <Input
            id="daily_start_time"
            type="time"
            value={formData.daily_start_time}
            onChange={(e) => setFormData((prev) => ({ ...prev, daily_start_time: e.target.value }))}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="daily_end_time">Daily End Time</Label>
          <Input
            id="daily_end_time"
            type="time"
            value={formData.daily_end_time}
            onChange={(e) => setFormData((prev) => ({ ...prev, daily_end_time: e.target.value }))}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Interests (select all that apply)</Label>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((interest) => (
            <button
              key={interest}
              type="button"
              onClick={() => handleInterestToggle(interest)}
              className={`px-3 py-1 rounded-full text-sm transition-colors ${
                formData.interests.includes(interest)
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {interest}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Budget Level</Label>
        <div className="flex gap-2 flex-wrap">
          {BUDGET_LEVELS.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setFormData((prev) => ({ ...prev, budget_level: level }))}
              className={`px-4 py-2 rounded-lg border-2 transition-colors capitalize ${
                formData.budget_level === level
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <Label>Preferences</Label>
        <div className="space-y-2">
          {[
            { key: 'senior_friendly', label: 'Senior Friendly (no difficult terrain)' },
            { key: 'avoid_trekking', label: 'Avoid Trekking' },
            { key: 'indoor_only', label: 'Indoor Only' },
            { key: 'veg_only', label: 'Vegetarian Food Only' },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData[key as keyof TripFormData] as boolean}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, [key]: e.target.checked }))
                }
                className="w-4 h-4 rounded border-slate-300 text-emerald-500 focus:ring-emerald-500"
              />
              <span className="text-sm text-slate-600">{label}</span>
            </label>
          ))}
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Planning your trip...' : 'Generate Itinerary'}
      </Button>
    </form>
  );
}