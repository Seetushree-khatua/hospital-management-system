"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import {
  onAuthStateChanged,
  signOut,
  signInWithEmailAndPassword,
  type User as FirebaseUser,
} from "firebase/auth";
import { auth } from "@/lib/firebase"; // ✅ Use already initialized auth

export type UserRole = "admin" | "doctor" | "receptionist" | "patient";

interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ✅ Define what each role can do
const rolePermissions: Record<UserRole, string[]> = {
  admin: [
    "view_dashboard",
    "manage_patients",
    "manage_doctors",
    "manage_appointments",
    "manage_pharmacy",
    "manage_billing",
    "view_reports",
    "manage_users",
  ],
  doctor: [
    "view_dashboard",
    "view_patients",
    "manage_appointments",
    "view_prescriptions",
    "manage_prescriptions",
  ],
  receptionist: [
    "view_dashboard",
    "manage_patients",
    "manage_appointments",
    "manage_billing",
    "view_reports",
  ],
  patient: [
    "view_dashboard",
    "view_appointments",
    "view_prescriptions",
    "view_bills",
  ],
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ✅ Monitor login state in Firebase
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const savedRole =
          (localStorage.getItem("userRole") as UserRole) || "patient";
        setUser({
          id: firebaseUser.uid,
          email: firebaseUser.email || "",
          role: savedRole,
          name: firebaseUser.email
            ? firebaseUser.email.split("@")[0]
            : "User",
        });
        setIsLoggedIn(true);
      } else {
        setUser(null);
        setIsLoggedIn(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // ✅ Login handler
  const login = async (email: string, password: string, role: UserRole) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      localStorage.setItem("userRole", role);
      const currentUser = auth.currentUser;
      if (currentUser) {
        setUser({
          id: currentUser.uid,
          email: currentUser.email || email,
          role,
          name: email.split("@")[0],
        });
        setIsLoggedIn(true);
      }
    } catch (error: any) {
      console.error("Login error:", error);
      alert("Login failed: " + error.message);
    }
  };

  // ✅ Logout handler
  const logout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem("userRole");
      setUser(null);
      setIsLoggedIn(false);
    } catch (error: any) {
      console.error("Logout error:", error);
    }
  };

  // ✅ Role-based permissions
  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    return rolePermissions[user.role]?.includes(permission) ?? false;
  };

  return (
    <AuthContext.Provider
      value={{ user, isLoggedIn, login, logout, hasPermission }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ✅ Custom Hook
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

