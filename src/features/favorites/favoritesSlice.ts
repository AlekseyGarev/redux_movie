import { PayloadAction } from '@reduxjs/toolkit';
import { createAppSlice } from '../../app/createAppSlice';
import { MovieSearchResult, MovieDetails } from '../movies/types';

interface FavoritesState {
  items: MovieSearchResult[];
}

const initialState: FavoritesState = {
  items: [],
};

export const favoritesSlice = createAppSlice({
  name: 'favorites',
  initialState,
  reducers: (create) => ({
    toggleFavorite: create.reducer(
      (state, action: PayloadAction<MovieSearchResult | MovieDetails>) => {
        const movie = action.payload;
        const index = state.items.findIndex((item) => item.imdbID === movie.imdbID);

        if (index >= 0) {
          
          state.items.splice(index, 1);
        } else { 
          state.items.push({
            imdbID: movie.imdbID,
            Title: movie.Title,
            Year: movie.Year,
            Type: movie.Type || 'movie',
            Poster: movie.Poster,
          });
        }
      }
    ),
  }),
  selectors: {
    selectFavoriteItems: (state) => state.items,
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export const { selectFavoriteItems } = favoritesSlice.selectors;