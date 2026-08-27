import type { Action, ThunkAction } from '@reduxjs/toolkit';
import { combineSlices, configureStore } from '@reduxjs/toolkit';
import { moviesSlice } from '../features/movies/moviesSlice';
import { favoritesSlice } from '../features/favorites/favoritesSlice';



const loadFavorites = () => {
  try {
    const data = localStorage.getItem('favorites');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Ошибка чтения favorites из localStorage:', error);
    return [];
  }
};

const rootReducer = combineSlices(moviesSlice, favoritesSlice);

export type RootState = ReturnType<typeof rootReducer>;

export const makeStore = (preloadedState?: Partial<RootState>) => {
  const store = configureStore({
    reducer: rootReducer,
    preloadedState: {
      favorites: {
        items: loadFavorites(),
      },
      ...preloadedState,
    },
  });

  store.subscribe(() => {
    const { favorites } = store.getState();
    localStorage.setItem('favorites', JSON.stringify(favorites.items));
  });

  return store;
};

export const store = makeStore();

export type AppStore = typeof store;
export type AppDispatch = AppStore['dispatch'];
export type AppThunk<R = {[key: string]: unknown}> = ThunkAction<
  R,
  RootState,
  unknown,
  Action
>;