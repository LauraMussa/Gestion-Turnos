"use client";

import { registerService } from "@/services/auth.services";
import { AuthContextType, RegisterType } from "@/types/auth.types";
import { User } from "@/types/user.types";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const handleAuthSuccess = (newToken: string, newUser: User) => {
    setToken(newToken);
    setUser(newUser);
    sessionStorage.setItem("token", newToken);
    sessionStorage.setItem("user", JSON.stringify(newUser));
  };

  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    const storedUser = sessionStorage.getItem("user");

    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Error parsing stored user data", error);
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = (token: string, user: User) => {
    handleAuthSuccess(token, user);
  };

  const signup = async (registerData: RegisterType) => {
    try {
      setIsLoading(true);
      const response = await registerService(registerData);

      if (response.access_token && response.user) {
        handleAuthSuccess(response.access_token, response.user);
      }
    } catch (error) {
      console.error("Error en registro", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  const logout = () => {
    setToken(null);
    setUser(null);

    // Limpiar Session Storage
    sessionStorage.clear();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user, // true si hay usuario
        isLoading,
        login,
        logout,
        signup,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Hook personalizado para usar el contexto fácilmente
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe ser usado dentro de un AuthProvider");
  }
  return context;
};
