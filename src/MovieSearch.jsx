import { useState, useEffect,useRef,useMemo,useCallback} from "react";
import UserContext from "./UserContext";
import { useContext } from "react";
function MovieSearch() {
  const inputRef = useRef(null);
  const [query, setQuery] = useState("batman");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { user } = useContext(UserContext);
  const moviesCount = useMemo(() => { return movies.length; }, [movies]);
  const handleSearch = useCallback(() => {
    inputRef.current.focus();
  }, []);
  // const renderCount = useRef(0);
  // renderCount.current+=1;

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
      <p>Current User: {user?.name??"Guest"}</p>
<p> total movies: {moviesCount}</p>
      {/* <p>Render Count: {renderCount.current}times</p> */}
      <input
      ref={inputRef}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search movies..."
      />
<button onClick={handleSearch}>Focus Input</button>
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