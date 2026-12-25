// import MovieSearch from "./MovieSearch";
import { useState} from "react";
import useFetch from "./useFetch";

function UserProfile() {
  // const [user, setUser] = useState(null);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(null);
  const [count, setCount] = useState(0);
  const [items, setItems] = useState(["apple", "banana"]);

  // useEffect(() => {
  //   fetch("https://jsonplaceholder.typicode.com/users/1")
  //     .then((res) => {
  //       if (!res.ok) throw new Error("Failed to fetch user");
  //       return res.json();
  //     })
  //     .then((data) => {
  //       setUser(data);
  //     })
  //     .catch((err) => setError(err))
  //     .finally(() => setLoading(false));
  // }, []);

  const { data, loading: fetchLoading, error: fetchError } = useFetch(
    "https://jsonplaceholder.typicode.com/users/1"
  );
  const addItem = () => {
    setItems([...items, "orange",]);
  };

  const increment = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };

  if (fetchLoading) return <p>Loading...</p>;
  if (fetchError) return <p>Error: {fetchError.message}</p>;

  return (
  
    <div>
      {/* <MovieSearch /> */}
      <h1>{data?.name??"loading..."}</h1>
      <p>Count: {count}</p>
      <button onClick={increment}>+2</button>
      <button onClick={addItem}>Add Fruit</button>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default UserProfile;