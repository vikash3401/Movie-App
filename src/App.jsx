import { useState , useEffect} from 'react'
import reactLogo from './assets/react.svg'

import './App.css'
import Search from './components/Search';
import Moviescard from './components/Moviescard';

function App() {
const api_key=import.meta.env.VITE_API_KEY;
const[error,seterror]=useState(null);
const [loading, setLoading] = useState(false);
const [movies, setMovies] = useState([]);
const fetchMovies = async () => {
  try {
    setLoading(true);
    seterror(null);
    if (!search.trim()) {
      setMovies([]);
      return;
    }
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${api_key}&s=${search}`
    );
    const data = await response.json();
    console.log(data);
    if (data.Response === "False") {
      seterror(data.Error);
      setMovies([]);
    } else {
      setMovies(data.Search);
    }
  } catch (error) {
    console.log(`Error fetching Movies:${error}`);
    seterror("Please try later");
  } finally {
    setLoading(false);
  }
};
  const[search,setsearch]=useState('');
 useEffect(() => {
  if (search.trim() !== "") {
    fetchMovies();
  }
}, [search]);
 return (
  <main>
 <div className="pattern"></div>
 <div className="wrapper">
  <header>
    <img src="./hero.png" alt="Hero Banner" />
    <h1>Find <span className="text-gradient">Movies</span>You will Enjoy!</h1>
  <Search search={search} setsearch={setsearch}></Search>
  </header>
  <section className='all-movies'>
    <h1>All Movies</h1>
  {loading && (
    <div className="loader-container">
      <span className="loader"></span>
    </div>
  )}
  {error && <p className="text-red-500">{error}</p>}
  {!loading && !error && movies.length > 0 && (
    <div className="movies-grid">
      {movies.map((movie) => (
        <Moviescard movie={movie}/>
      ))}
    </div>
  )}
  </section>
 </div></main>
 )
}

export default App
