

const MoviePicker = ({ movies, activeMovie, setActiveMovie }) => {
  return (
    <div className="movie-picker">
      <h2>Select a Movie</h2>
      <div className="movie-list">
        {movies.map((movie) => (
          <button key={movie.id} 
          className={`movie-button ${activeMovie.id === movie.id ? 'active' : ''}`}
          onClick={()=>setActiveMovie(movie)}>
            {movie.title} - {movie.price} €
          </button>
        ))}
      </div>
    </div>
  );
};

export default MoviePicker;
