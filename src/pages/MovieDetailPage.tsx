import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  fetchMovieDetails,
  clearDetails,
  selectSelectedMovie,
  selectDetailsLoading,
  selectMoviesError,
} from '../features/movies/moviesSlice';
import { toggleFavorite, selectFavoriteItems } from '../features/favorites/favoritesSlice';

export default function MovieDetailPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  const movie = useAppSelector(selectSelectedMovie);
  const loading = useAppSelector(selectDetailsLoading);
  const error = useAppSelector(selectMoviesError);
  const favorites = useAppSelector(selectFavoriteItems);

  useEffect(() => {
    if (id) {
      dispatch(fetchMovieDetails(id));
    }
    
    return () => {
      dispatch(clearDetails());
    };
  }, [dispatch, id]);

  if (loading) return <p>Загрузка информации о фильме...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!movie) return null;

  const isFav = favorites.some((item) => item.imdbID === movie.imdbID);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/">← Назад к поиску</Link>
      
      <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
          alt={movie.Title}
          style={{ width: '300px', height: '450px', objectFit: 'cover', borderRadius: '8px' }}
        />

        <div>
          <h2>{movie.Title} ({movie.Year})</h2>
          <p><strong>Жанр:</strong> {movie.Genre}</p>
          <p><strong>Продолжительность:</strong> {movie.Runtime}</p>
          <p><strong>Режиссер:</strong> {movie.Director}</p>
          <p><strong>Актеры:</strong> {movie.Actors}</p>
          <p><strong>Рейтинг IMDb:</strong> ⭐ {movie.imdbRating}</p>
          <p><strong>Сюжет:</strong> {movie.Plot}</p>
          <p><strong>Награды:</strong> {movie.Awards}</p>

          <button
            onClick={() => dispatch(toggleFavorite(movie))}
            style={{
              marginTop: '1rem',
              padding: '0.6rem 1.2rem',
              cursor: 'pointer',
              background: isFav ? '#ff4d4f' : '#1890ff',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
            }}
          >
            {isFav ? 'Удалить из избранного' : 'Добавить в избранное'}
          </button>
        </div>
      </div>
    </div>
  );
}