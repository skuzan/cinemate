const Cinema = ({ activeMovie, selectedSeats, onSeatsClick }) => {
  return (
    <div className="cinema">
      <div
        className={`screen screen-${activeMovie.title.toLowerCase()}`}
      >
        {activeMovie.title}
      </div>
      <div className="cinema-grid">
        {Array.from({ length: 64 }).map((_, index) => {
          const seatId = index + 1;
          const isOccupied = activeMovie.occupied.includes(seatId);
          const isSelected = selectedSeats.includes(seatId);

          return (
            <div
              key={seatId}
              className={`seat ${isOccupied ? "occupied" : ""} ${
                isSelected ? "selected" : ""
              }`}
              onClick={() => !isOccupied && onSeatsClick(seatId)}
            >
              {seatId}
            </div>
          );
        })}
      </div>
      <div className="legend">
        <div className="legend-item">
          <span className="seat"></span>Empty
        </div>
        <div className="legend-item">
          <span className="seat selected"></span>Selected
        </div>
        <div className="legend-item">
          <span className="seat occupied"></span>Occupied
        </div>
      </div>
    </div>
  );
};

export default Cinema;
