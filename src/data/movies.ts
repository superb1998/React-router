export interface Movie {
  id: number;
  title: string;
  poster: string;
  year: number;
  genre: string;
  description: string;
  trailerUrl: string;
}

export const movies: Movie[] = [
  {
    id: 1,
    title: "The Matrix",
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=450&fit=crop",
    year: 1999,
    genre: "Sci-Fi",
    description: "A computer programmer discovers that reality as he knows it is actually a simulation, and he is 'The One' who can manipulate it. Join Neo on his journey to save humanity from the machines that have enslaved them in a digital prison.",
    trailerUrl: "https://www.youtube.com/embed/vKQi3bBA1y8"
  },
  {
    id: 2,
    title: "Inception",
    poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=450&fit=crop",
    year: 2010,
    genre: "Thriller",
    description: "Dom Cobb is a skilled thief who steals secrets from deep within the subconscious during the dream state. He's offered a chance to have his criminal record erased in exchange for completing an 'inception' - planting an idea rather than stealing one.",
    trailerUrl: "https://www.youtube.com/embed/YoHD9XEInc0"
  },
  {
    id: 3,
    title: "Interstellar",
    poster: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=300&h=450&fit=crop",
    year: 2014,
    genre: "Sci-Fi",
    description: "In a near future where Earth is becoming uninhabitable, a team of astronauts travels through a wormhole near Saturn in search of a new home for humanity. A touching story about love, sacrifice, and the survival of our species.",
    trailerUrl: "https://www.youtube.com/embed/zSWdZVtXT7E"
  },
  {
    id: 4,
    title: "The Dark Knight",
    poster: "https://images.unsplash.com/photo-1478720568477-b0834d467c7e?w=300&h=450&fit=crop",
    year: 2008,
    genre: "Action",
    description: "Batman faces his greatest challenge yet when the Joker wreaks havoc on Gotham City. With the help of Lieutenant Jim Gordon and District Attorney Harvey Dent, Batman must stop the Joker's reign of chaos and terror.",
    trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY"
  },
  {
    id: 5,
    title: "Pulp Fiction",
    poster: "https://images.unsplash.com/photo-1489599112765-e623367292e5?w=300&h=450&fit=crop",
    year: 1994,
    genre: "Crime",
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption. Quentin Tarantino's masterpiece of non-linear storytelling and unforgettable dialogue.",
    trailerUrl: "https://www.youtube.com/embed/s7EdQ4FqbhY"
  },
  {
    id: 6,
    title: "The Shawshank Redemption",
    poster: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=450&fit=crop",
    year: 1994,
    genre: "Drama",
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency. A powerful story about hope, friendship, and the human spirit's ability to endure.",
    trailerUrl: "https://www.youtube.com/embed/6hB3S9bIaco"
  }
];
