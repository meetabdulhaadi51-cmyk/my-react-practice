import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import UserProfile from "./UserProfile";
import MovieSearch from "./MovieSearch";
import UserContext from "./UserContext";
import { useState } from "react";
function App() {
  const [user, setUser] = useState({name:"Leanne Graham"});

  return (<UserContext.Provider value={{ user, setUser }}>
    <BrowserRouter>
      <nav>
        <Link to="/">Profile</Link> | <Link to="/movies">Movies</Link>
      </nav>
      <Routes>
        <Route path="/" element={<UserProfile />} />
        <Route path="/movies" element={<MovieSearch />} />
      </Routes>
    </BrowserRouter>
  </UserContext.Provider>

  );
}

export default App;