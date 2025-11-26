import { useEffect, useState } from "react";
import "./App.css";
import { MOVIES } from "./constants/movies";
import MoviePicker from "./components/MoviePicker";
import Cinema from "./components/Cinema";
import OrderSummary from "./components/OrderSummary";

function App() {
  const [activeMovie, setActiveMovie] = useState(MOVIES[0]);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const handleSeatClick = (seatId) => {
    const isSelected = selectedSeats.includes(seatId);
    if (isSelected) {
      const newSeats = selectedSeats.filter((id) => id !== seatId);
      setSelectedSeats(newSeats);
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  useEffect(() => {
    setSelectedSeats([]);
  }, [activeMovie]);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Cinemate</h1>
        <p>Cinema Ticket Reservation System</p>
      </header>
      <main>
        <MoviePicker
          movies={MOVIES}
          activeMovie={activeMovie}
          setActiveMovie={setActiveMovie}
        />

        <Cinema
          activeMovie={activeMovie}
          selectedSeats={selectedSeats}
          onSeatsClick={handleSeatClick}
        />

        <OrderSummary
        selectedSeats={selectedSeats}
        activeMovie={activeMovie}
        
        />
      </main>
    </div>
  );
}

export default App;
