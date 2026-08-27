import { createAppSlice } from '../../app/createAppSlice';
import { MovieSearchResult, MovieDetails, SearchResponse } from './types';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

interface MoviesState {
  searchResults: MovieSearchResult[];
  selectedMovie: MovieDetails | null;
  loading: boolean;
  detailsLoading: boolean;
  error: string | null;
}

const initialState: MoviesState = {
  searchResults: [],
  selectedMovie: null,
  loading: false,
  detailsLoading: false,
  error: null,
};

export const moviesSlice = createAppSlice({
  name: 'movies',
  initialState,
  reducers: (create) => ({
    clearDetails: create.reducer((state) => {
      state.selectedMovie = null;
    }),
    searchMovies: create.asyncThunk<MovieSearchResult[], string>(
      async (searchTerm, { rejectWithValue }) => {
        try {
          const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}`);
          const data: SearchResponse = await res.json();
          if (data.Response === 'False') {
            return rejectWithValue(data.Error || 'Фильмы не найдены');
          }
          return data.Search || [];
        } catch {
          return rejectWithValue('Ошибка сети при загрузке данных');
        }
      },
      {
        pending: (state) => {
          state.loading = true;
          state.error = null;
        },
        fulfilled: (state, action) => {
          state.loading = false;
          state.searchResults = action.payload;
        },
        rejected: (state, action) => {
          state.loading = false;
          state.error = action.payload as string;
          state.searchResults = [];
        },
      }
    ),
    fetchMovieDetails: create.asyncThunk<MovieDetails, string>(
      async (id, { rejectWithValue }) => {
        try {
          const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}`);
          const data = await res.json();
          if (data.Response === 'False') {
            return rejectWithValue(data.Error || 'Не удалось загрузить детали фильма');
          }
          return data as MovieDetails;
        } catch {
          return rejectWithValue('Ошибка сети при загрузке деталей');
        }
      },
      {
        pending: (state) => {
          state.detailsLoading = true;
          state.error = null;
        },
        fulfilled: (state, action) => {
          state.detailsLoading = false;
          state.selectedMovie = action.payload;
        },
        rejected: (state, action) => {
          state.detailsLoading = false;
          state.error = action.payload as string;
        },
      }
    ),
  }),
  selectors: {
    selectSearchResults: (state) => state.searchResults,
    selectSelectedMovie: (state) => state.selectedMovie,
    selectMoviesLoading: (state) => state.loading,
    selectDetailsLoading: (state) => state.detailsLoading,
    selectMoviesError: (state) => state.error,
  },
});

export const { clearDetails, searchMovies, fetchMovieDetails } = moviesSlice.actions;
export const {
  selectSearchResults,
  selectSelectedMovie,
  selectMoviesLoading,
  selectDetailsLoading,
  selectMoviesError,
} = moviesSlice.selectors;