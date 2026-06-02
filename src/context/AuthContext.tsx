import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: number;
  email: string;
  full_name: string | null;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName?: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => {
    try {
      return localStorage.getItem('token');
    } catch {
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (token) {
      const userId = parseInt(token.replace('mock_token_', ''));
      const foundUser = mockDB.users.find(u => u.id === userId);
      if (foundUser) {
        setUser({ id: foundUser.id, email: foundUser.email, full_name: foundUser.full_name });
      }
    }
    setIsLoading(false);
  }, [token]);

  const login = async (email: string, password: string) => {
    await new Promise(r => setTimeout(r, 300));
    const foundUser = mockDB.users.find(u => u.email === email && u.password === password);
    if (!foundUser) throw new Error('Invalid email or password');
    const newToken = `mock_token_${foundUser.id}`;
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser({ id: foundUser.id, email: foundUser.email, full_name: foundUser.full_name });
  };

  const register = async (email: string, password: string, fullName?: string) => {
    await new Promise(r => setTimeout(r, 300));
    if (mockDB.users.find(u => u.email === email)) throw new Error('Email already registered');
    const newUser = { id: mockDB.userIdCounter++, email, password, full_name: fullName || null };
    mockDB.users.push(newUser);
    const newToken = `mock_token_${newUser.id}`;
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser({ id: newUser.id, email: newUser.email, full_name: newUser.full_name });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

// In-memory database
interface MockUser {
  id: number;
  email: string;
  password: string;
  full_name: string | null;
}

export interface TripItem {
  id: number;
  poi_id: string;
  poi_name: string;
  day_index: number;
  slot_index: number;
  start_time: string;
  end_time: string;
  travel_min_from_prev: number;
  cost_est: number;
}

export interface Trip {
  id: number;
  title: string;
  city: string;
  start_date: string;
  end_date: string;
  status: string;
  total_cost: number;
  total_travel_min: number;
  items: TripItem[];
}

export const mockDB = {
  users: [] as MockUser[],
  trips: [] as Trip[],
  tripIdCounter: 1,
  userIdCounter: 1,
};