import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type UserRole = "attendee" | "organizer" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Demo users for local testing
const DEMO_USERS: (User & { password: string })[] = [
  { id: "u1", name: "Alex Rivera", email: "alex@demo.com", password: "demo123", role: "attendee", avatar: "👤" },
  { id: "u2", name: "Sarah Mitchell", email: "sarah@demo.com", password: "demo123", role: "organizer", avatar: "🎪" },
  { id: "u3", name: "Admin User", email: "admin@demo.com", password: "demo123", role: "admin", avatar: "⚙️" },
];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("evently_user");
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch {}
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const found = DEMO_USERS.find((u) => u.email === email && u.password === password);
    if (!found) throw new Error("Invalid email or password");
    const { password: _, ...userData } = found;
    setUser(userData);
    localStorage.setItem("evently_user", JSON.stringify(userData));
  };

  const signup = async (name: string, email: string, password: string, role: UserRole) => {
    if (DEMO_USERS.some((u) => u.email === email)) throw new Error("Email already exists");
    const newUser: User = { id: `u${Date.now()}`, name, email, role, avatar: "👤" };
    setUser(newUser);
    localStorage.setItem("evently_user", JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("evently_user");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
