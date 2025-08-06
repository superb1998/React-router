import { useParams, Link, Navigate } from 'react-router-dom';
import { movies } from '../data/movies';
import './MovieDetail.css';

export const MovieDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const movie = movies.find(m => m.id === Number(id));

  if (!movie) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="movie-detail">
      <Link to="/" className="back-button">
        ← Back to Movies
      </Link>
      
      <div className="movie-content">
        <div className="movie-poster-section">
          <img 
            src={movie.poster} 
            alt={movie.title}
            className="detail-poster"
          />
        </div>
        
        <div className="movie-info-section">
          <h1 className="detail-title">{movie.title}</h1>
          <div className="movie-meta">
            <span className="year">{movie.year}</span>
            <span className="genre">{movie.genre}</span>
          </div>
          
          <div className="description">
            <h2>Description</h2>
            <p>{movie.description}</p>
          </div>
          
          <div className="trailer-section">
            <h2>Trailer</h2>
            <div className="trailer-container">
              <iframe
                src={movie.trailerUrl}
                title={`${movie.title} trailer`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="trailer-iframe"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
