import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

const FavoritesContext =
  createContext<any>({});

export function FavoritesProvider({
  children,
}: any) {
  const [favorites, setFavorites] =
    useState<number[]>([]);

  // LOAD FAVORITES

  useEffect(() => {
    loadFavorites();
  }, []);

  async function loadFavorites() {
    try {
      const storage =
        await AsyncStorage.getItem(
          "@docelivery:favorites"
        );

      if (storage) {
        setFavorites(
          JSON.parse(storage)
        );
      }
    } catch (error) {
      console.log(error);
    }
  }

  // TOGGLE FAVORITE

  async function toggleFavorite(
    id: number
  ) {
    let updatedFavorites = [];

    if (favorites.includes(id)) {
      updatedFavorites =
        favorites.filter(
          (item) => item !== id
        );
    } else {
      updatedFavorites = [
        ...favorites,
        id,
      ];
    }

    setFavorites(updatedFavorites);

    await AsyncStorage.setItem(
      "@docelivery:favorites",

      JSON.stringify(updatedFavorites)
    );
  }

  // CHECK FAVORITE

  function isFavorite(id: number) {
    return favorites.includes(id);
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,

        toggleFavorite,

        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(
    FavoritesContext
  );
}