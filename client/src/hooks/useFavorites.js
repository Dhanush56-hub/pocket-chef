import { useEffect, useMemo, useState } from 'react';

const FAVORITES_KEY = 'pocket-chef-favorites';

const buildRecipeKey = (recipe = {}) => {
  if (recipe._id) return `id:${recipe._id}`;
  if (recipe.id) return `id:${recipe.id}`;

  const name = (recipe.name || '').trim().toLowerCase();
  const timeRequired = recipe.timeRequired ?? '';
  const difficulty = (recipe.difficulty || '').trim().toLowerCase();
  const type = (recipe.type || '').trim().toLowerCase();

  return `meta:${name}|${timeRequired}|${difficulty}|${type}`;
};

const normalizeRecipe = (recipe = {}) => ({
  ...recipe,
  favoriteKey: buildRecipeKey(recipe),
});

const readStoredFavorites = () => {
  try {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (!stored) return [];

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];

    return parsed.map(normalizeRecipe);
  } catch (error) {
    console.error('Failed to read favorites from storage:', error);
    return [];
  }
};

export const useFavorites = () => {
  const [favorites, setFavorites] = useState(() => readStoredFavorites());

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const favoriteKeys = useMemo(() => new Set(favorites.map((fav) => fav.favoriteKey)), [favorites]);

  const isFavorite = (recipe) => favoriteKeys.has(buildRecipeKey(recipe));

  const toggleFavorite = (recipe) => {
    const normalizedRecipe = normalizeRecipe(recipe);

    setFavorites((previous) => {
      const exists = previous.some((fav) => fav.favoriteKey === normalizedRecipe.favoriteKey);
      if (exists) {
        return previous.filter((fav) => fav.favoriteKey !== normalizedRecipe.favoriteKey);
      }
      return [normalizedRecipe, ...previous];
    });

    return !favoriteKeys.has(normalizedRecipe.favoriteKey);
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  return {
    favorites,
    isFavorite,
    toggleFavorite,
    clearFavorites,
  };
};
