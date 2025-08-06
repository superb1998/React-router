import { Link } from 'react-router-dom';
import type { Movie } from '../data/movies';
import './MovieCard.css';

interface MovieCardProps {
  movie: Movie;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card-link">
      <div className="movie-card">
        <img 
          src={movie.poster} 
          alt={movie.title}
          className="movie-poster"
        />
        <div className="movie-info">
          <h3 className="movie-title">{movie.title}</h3>
          <p className="movie-year">{movie.year}</p>
          <p className="movie-genre">{movie.genre}</p>
        </div>
      </div>
    </Link>
  );
};
