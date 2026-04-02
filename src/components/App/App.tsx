//import { useState } from "react";
import css from "./App.module.css";
import SearchBar from "../SearchBar/SearchBar";
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";
import { useState } from "react";
import type { Movie } from "../../types/movie";
import { searchMovies } from "../../services/movieService";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [error, setError] = useState<boolean>(false);
  const [selectMovie, setSelectMovie] = useState<Movie | null>(null);

  const fetchMovies = async (query: string) => {
    setMovies([]);
    setError(false);
    setSelectMovie(null);

    try {
      setLoading(true);
      const response = await searchMovies(query);
      if (response.length === 0) {
        toast.error("No movies found for your request.");
        return;
      }
      setMovies(response);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={css.app}>
      <Toaster position="top-center" reverseOrder={true} />
      <SearchBar onSubmit={fetchMovies} />
      <Loader isLoading={loading} />
      {error && <ErrorMessage />}
      {movies.length > 0 && (
        <MovieGrid
          movies={movies}
          onSelect={(movie) => setSelectMovie(movie)}
        />
      )}
      {selectMovie && (
        <MovieModal movie={selectMovie} onClose={() => setSelectMovie(null)} />
      )}
    </div>
  );
}
