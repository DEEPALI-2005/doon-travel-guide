import { useAuth } from '../context/AuthContext';

export function Profile() {
  const { user, logout } = useAuth();

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="text-2xl font-semibold text-slate-800">Profile</h2>
        </div>
        <div className="px-6 py-4 space-y-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800">{user?.email}</div>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">Full Name</label>
            <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800">{user?.full_name || 'Not set'}</div>
          </div>
          <div className="pt-4">
            <button
              onClick={logout}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}