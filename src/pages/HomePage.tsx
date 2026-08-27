import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  searchMovies,
  selectSearchResults,
  selectMoviesLoading,
  selectMoviesError,
} from '../features/movies/moviesSlice';
import { toggleFavorite, selectFavoriteItems } from '../features/favorites/favoritesSlice';
import MovieSkeleton from '../components/MovieSkeleton';

export default function HomePage() {
  const [query, setQuery] = useState('Green');
  const dispatch = useAppDispatch();

  const movies = useAppSelector(selectSearchResults);
  const loading = useAppSelector(selectMoviesLoading);
  const error = useAppSelector(selectMoviesError);
  const favorites = useAppSelector(selectFavoriteItems);

  useEffect(() => {
    if (!query.trim()) return;

    const timer = setTimeout(() => {
      dispatch(searchMovies(query));
    }, 500);

    return () => clearTimeout(timer);
  }, [query, dispatch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      dispatch(searchMovies(query));
    }
  };

  return (
    <div>
      <form onSubmit={handleSearch} style={{ marginBottom: '1.5rem' }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Введите название фильма..."
          style={{ padding: '0.5rem', width: '300px', maxWidth: '80%' }}
        />
        <button type="submit" style={{ padding: '0.5rem 1rem', marginLeft: '0.5rem' }}>
          Найти
        </button>
      </form>

      
      {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}

      
      {loading ? (
        <MovieSkeleton />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
          {movies.map((movie) => {
            const isFav = favorites.some((fav) => fav.imdbID === movie.imdbID);

            return (
              <div
                key={movie.imdbID}
                style={{
                  border: '1px solid #ccc',
                  padding: '1rem',
                  borderRadius: '8px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                
                <Link to={`/movie/${movie.imdbID}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <img
                    src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
                    alt={movie.Title}
                    style={{ width: '100%', height: '280px', objectFit: 'cover', borderRadius: '4px' }}
                  />
                  <h3 style={{ margin: '0.5rem 0 0.25rem 0' }}>{movie.Title}</h3>
                  <p style={{ margin: 0, color: '#666' }}>{movie.Year} ({movie.Type})</p>
                </Link>

                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                  <Link to={`/movie/${movie.imdbID}`}>Детали</Link>
                  <button
                    onClick={() => dispatch(toggleFavorite(movie))}
                    style={{ cursor: 'pointer', padding: '0.4rem 0.8rem' }}
                  >
                    {isFav ? '❤️ В избранном' : '🤍 В избранное'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}