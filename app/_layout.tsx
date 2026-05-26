import { Stack } from "expo-router";

import { CartProvider } from "../context/CartContext";

import { AuthProvider } from "../context/AuthContext";

import { FavoritesProvider } from "../context/FavoritesContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <CartProvider>
          <Stack
            screenOptions={{
              headerShown: false,
            }}
          />
        </CartProvider>
      </FavoritesProvider>
    </AuthProvider>
  );
}