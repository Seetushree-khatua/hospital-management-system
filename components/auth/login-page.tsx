"use client";



import "./login-page.css";
import { useState } from "react";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { useAuth, type UserRole } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// ✅ Import Firebase app and auth
import { app, auth, db } from "@/lib/firebase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();

  // ✅ Login existing user
  const handleLogin = async (role: UserRole) => {
    if (email && password) {
      try {
        await signInWithEmailAndPassword(auth, email, password);
        login(email, password, role);
        alert(`✅ Logged in successfully as ${role}`);
      } catch (error: any) {
        if (error.code === "auth/user-not-found") {
          alert("❌ Account not found. Please register first.");
        } else if (error.code === "auth/wrong-password") {
          alert("❌ Incorrect password.");
        } else {
          alert("⚠️ Login failed: " + error.message);
        }
      }
    } else {
      alert("Please enter both email and password.");
    }
  };

  // ✅ Register new user
  const handleRegister = async () => {
    if (email && password) {
      try {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("🎉 Account created successfully! You can now log in.");
      } catch (error: any) {
        if (error.code === "auth/email-already-in-use") {
          alert("⚠️ This email is already registered.");
        } else if (error.code === "auth/weak-password") {
          alert("⚠️ Password should be at least 6 characters.");
        } else {
          alert("⚠️ Registration failed: " + error.message);
        }
      }
    } else {
      alert("Please enter email and password.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-overlay">
        <Card className="login-card">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">HMS</h1>
            <p className="text-neutral-600">Hospital Management System</p>
          </div>

          {/* Email and Password */}
          <div className="space-y-4 mb-8">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Role-based Login Buttons */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-neutral-700 text-center">Login as:</p>
            <Button onClick={() => handleLogin("admin")} className="w-full bg-primary hover:bg-primary-dark text-white">
              Admin Login
            </Button>
            <Button onClick={() => handleLogin("doctor")} className="w-full bg-success hover:bg-green-600 text-white">
              Doctor Login
            </Button>
            <Button onClick={() => handleLogin("receptionist")} className="w-full bg-warning hover:bg-amber-600 text-white">
              Receptionist Login
            </Button>
            <Button onClick={() => handleLogin("patient")} className="w-full bg-neutral-600 hover:bg-neutral-700 text-white">
              Patient Login
            </Button>

            {/* Register */}
            <div className="text-center mt-6">
              <p className="text-sm mb-2 text-neutral-700">New user?</p>
              <Button onClick={handleRegister} className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                Register New Account
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

