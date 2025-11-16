import React from "react";
import MovieCard from "../MovieCard";
import "./movieList.css";

const MoviesList = ({ movies, searchTitle, searchRate }) => {
  return (
    <div className="movies-list">
      {movies
        //filter arrays of movies by title
        .filter(
          (movie) =>
            movie.title.toLowerCase().includes(searchTitle.toLowerCase()) &&
            movie.rate >= searchRate
        )
        .map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
    </div>
  );
};

export default MoviesList;
