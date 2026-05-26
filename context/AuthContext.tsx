import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import AuthService from "../services/authService";

const AuthContext = createContext<any>(
  {}
);

export function AuthProvider({
  children,
}: any) {
  const [user, setUser] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  // AUTO LOGIN

  useEffect(() => {
    loadUser();
  }, []);

  async function loadUser() {
    try {
      const userStorage =
        await AsyncStorage.getItem(
          "@docelivery:user"
        );

      if (userStorage) {
        setUser(
          JSON.parse(userStorage)
        );
      }
    } catch (error) {
      console.log(error);
    }
  }

  // LOGIN

  async function login(
    email: string,
    senha: string
  ) {
    try {
      setLoading(true);

      const response =
        await AuthService.loginCliente({
          email,
          senha,
        });

      setUser(response.user);

      // SALVAR STORAGE

      await AsyncStorage.setItem(
        "@docelivery:user",

        JSON.stringify(response.user)
      );

      return response;
    } catch (error) {
      console.log(error);

      throw error;
    } finally {
      setLoading(false);
    }
  }

  // LOGOUT

  async function logout() {
    await AuthService.logout();

    setUser(null);

    await AsyncStorage.removeItem(
      "@docelivery:user"
    );
  }

  return (
    <AuthContext.Provider
      value={{
        user,

        loading,

        login,

        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}