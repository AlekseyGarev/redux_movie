import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { selectFavoriteItems, toggleFavorite } from '../features/favorites/favoritesSlice';

export default function FavoritesPage() {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(selectFavoriteItems);

  if (favorites.length === 0) {
    return (
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <h2>Избранные фильмы</h2>
        <p>Ваш список избранного пуст.</p>
        <Link to="/">Перейти к поиску</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Избранные фильмы</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '1rem',
          marginTop: '1rem',
        }}
      >
        {favorites.map((movie) => (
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
            <div>
              <img
                src={
                  movie.Poster !== 'N/A'
                    ? movie.Poster
                    : 'https://via.placeholder.com/300x450?text=No+Poster'
                }
                alt={movie.Title}
                style={{ width: '100%', height: '280px', objectFit: 'cover', borderRadius: '4px' }}
              />
              <h3 style={{ margin: '0.5rem 0 0.25rem 0' }}>{movie.Title}</h3>
              <p style={{ margin: 0, color: '#666' }}>{movie.Year}</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
              <Link to={`/movie/${movie.imdbID}`}>Детали</Link>
              <button
                onClick={() => dispatch(toggleFavorite(movie))}
                style={{ cursor: 'pointer', background: '#ff4d4f', color: '#fff', border: 'none', padding: '0.3rem 0.6rem', borderRadius: '4px' }}
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}