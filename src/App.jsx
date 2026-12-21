import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import UserProfile from "./UserProfile";
import MovieSearch from "./MovieSearch";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Profile</Link> | <Link to="/movies">Movies</Link>
      </nav>

      <Routes>
        <Route path="/" element={<UserProfile />} />
        <Route path="/movies" element={<MovieSearch />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;