import { useState } from "react";
import "./App.css";
import { moviesData } from "./moviesData";
import MoviesList from "./components/movieList/MoviesList";
import AddMovie from "./components/addMovie/AddMovie";
import FilterByTitle from "./components/FilterByTitle";
import FilterByRate from "./components/Rating";

function App() {
  const [movies, setMovies] = useState(moviesData);
  const [searchTitle, setSearchTitle] = useState("");
  const [searchRate, setSearchRate] = useState(1);

  // fonction to add a new movie
  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };
  return (
    <div className="App">
      <h1>Movie App</h1>
      {/* filter by title */}
      <FilterByTitle
        searchTitle={searchTitle}
        setSearchTitle={setSearchTitle}
      />
      {/*filter by rate*/}
      <FilterByRate
        searchRate={searchRate}
        setSearchRate={setSearchRate}
        isRating={false}
      />
      {/* add movie component */}
      <AddMovie movieAdd={addMovie} />
      {/* movies list component */}
      <MoviesList
        movies={movies}
        searchTitle={searchTitle}
        searchRate={searchRate}
      />
    </div>
  );
}

export default App;
