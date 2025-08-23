// src/hooks/useFavoritos.js
import { useState, useEffect } from 'react';

// ALTERE O NOME DA FUNÇÃO AQUI
export const useFavoritos = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    try {
      const storedFavorites = JSON.parse(localStorage.getItem('favorites')) || [];
      setFavorites(storedFavorites);
    } catch (error) {
      console.error("Erro ao ler os favoritos do localStorage:", error);
      setFavorites([]);
    }
  }, []);

  const saveFavorites = (newFavorites) => {
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const addFavorite = (filme) => {
    if (favorites.some((fav) => fav.id === filme.id)) return;
    const newFavorites = [...favorites, filme];
    saveFavorites(newFavorites);
  };

  const removeFavorite = (filmeId) => {
    const newFavorites = favorites.filter((fav) => fav.id !== filmeId);
    saveFavorites(newFavorites);
  };

  const isFavorite = (filmeId) => {
    return favorites.some((fav) => fav.id === filmeId);
  };

  // O nome aqui também deve corresponder
  return { favorites, addFavorite, removeFavorite, isFavorite };
};