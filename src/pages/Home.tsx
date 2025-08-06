import { movies } from '../data/movies';
import { MovieCard } from '../components/MovieCard';
import './Home.css';

export const Home: React.FC = () => {
  return (
    <div className="home">
      <header className="home-header">
        <h1>Movie Collection</h1>
        <p>Discover amazing movies and watch their trailers</p>
      </header>
      
      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};
