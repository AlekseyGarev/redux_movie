import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import FavoritesPage from './pages/FavoritesPage';
import MovieDetailPage from './pages/MovieDetailPage';

export function App() {
  return (
    <div>
      <nav style={{ padding: '1rem', display: 'flex', gap: '1rem', background: '#f0f0f0' }}>
        <Link to="/">Поиск</Link>
        <Link to="/favorites">Избранное</Link>
      </nav>
      <main style={{ padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movie/:id" element={<MovieDetailPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;