import { useState, useEffect } from "react";

function MovieSearch() {
  const [query, setQuery] = useState("batman");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
const timer= setTimeout(() => {
      fetch(`https://www.omdbapi.com/?s=${query}&apikey=trilogy`)
        .then((res) => res.json())
        .then((data) => setMovies(data.Search ?? []))
        .catch((err) => setError(err))
        .finally(() => setLoading(false));
    }, 500);

      return()=>clearTimeout(timer);
  }, [query]);



  return (
    <div>
      <input
      
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search movies..."
      />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error  : {error.message}</p>}
      <ul>
        {movies.map((movie) => (
          <li key={movie.imdbID}>{movie.Title}</li>
        ))}
      </ul>
    </div>
  );
}

export default MovieSearch;