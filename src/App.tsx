import { useState } from "react";

// 🎯 Type cho Movie
interface Movie {
  id: string;
  movieName: string;
  description: string;
  image: string;
  episode: string;
}

// 🎯 Data
const moviesData: Movie[] = [
  {
    id: "1",
    movieName: "Weather With You",
    description:
      "Mùa hè năm đầu cấp Ba, Hodaka bỏ nhà ra đi. Cậu từ một hòn đảo xa xôi hẻo lánh đến Tokyo...",
    image:
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&h=450&fit=crop",
    episode: "01",
  },
  {
    id: "2",
    movieName: "One Piece",
    description:
      "One Piece là bộ truyện tranh nổi tiếng của Oda Eiichiro...",
    image:
      "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400&h=600&fit=crop",
    episode: "1018",
  },
  {
    id: "3",
    movieName: "Boruto: Naruto Next Generations",
    description:
      "Boruto kể về thế hệ sau của Naruto...",
    image:
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&h=600&fit=crop",
    episode: "250",
  },
];

// ================= HEADER =================
function Header() {
  return (
    <header className="flex items-center justify-between px-16 py-6 bg-[#1a1d29]">
      <div className="flex items-center gap-12">
        <h1 className="text-white text-3xl font-bold">Anonime</h1>
        <nav className="flex gap-8">
          <a href="#" className="text-white hover:text-gray-300 transition">
            Home
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition">
            List anime
          </a>
        </nav>
      </div>

      <input
        type="text"
        placeholder="Search anime or movie"
        className="bg-[#2a2d3a] text-white px-6 py-3 rounded-full w-80 outline-none placeholder-gray-500"
      />
    </header>
  );
}

// ================= BANNER =================
interface BannerProps {
  movie: Movie;
}

function Banner({ movie }: BannerProps) {
  return (
    <section className="px-16 py-8">
      <h2 className="text-white text-4xl font-bold mb-2">Explore</h2>
      <p className="text-gray-400 mb-6">What are you gonna watch today?</p>

      <div className="relative rounded-2xl overflow-hidden h-96">
        <img
          src={movie.image}
          alt={movie.movieName}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent">
          <div className="absolute bottom-0 left-0 p-10 max-w-2xl">
            <h3 className="text-white text-5xl font-bold mb-4">
              {movie.movieName}
            </h3>
            <p className="text-gray-200 text-sm">{movie.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ================= MOVIE CARD =================
interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
}

function MovieCard({ movie, onClick }: MovieCardProps) {
  return (
    <div
      className="cursor-pointer transition transform hover:scale-105"
      onClick={onClick}
    >
      <div className="relative rounded-lg overflow-hidden mb-3">
        <img
          src={movie.image}
          alt={movie.movieName}
          className="w-full h-72 object-cover"
        />

        <div className="absolute top-2 left-2 bg-white/90 text-black text-xs font-semibold px-3 py-1 rounded">
          Episode {movie.episode}
        </div>
      </div>

      <h4 className="text-white font-semibold text-sm">
        {movie.movieName}
      </h4>
    </div>
  );
}

// ================= NEW RELEASE =================
interface NewReleaseProps {
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
}

function NewRelease({ movies, onMovieClick }: NewReleaseProps) {
  return (
    <section className="px-16 py-8">
      <h2 className="text-white text-3xl font-bold mb-6">New Release</h2>

      <div className="grid grid-cols-6 gap-6">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onClick={() => onMovieClick(movie)}
          />
        ))}
      </div>
    </section>
  );
}

// ================= APP =================
export default function App() {
  const [selectedMovie, setSelectedMovie] = useState<Movie>(moviesData[0]);

  function handleMovieClick(movie: Movie) {
    setSelectedMovie(movie);
  }

  return (
    <div className="min-h-screen bg-[#0f111d]">
      <Header />
      <Banner movie={selectedMovie} />
      <NewRelease movies={moviesData} onMovieClick={handleMovieClick} />
    </div>
  );
}
