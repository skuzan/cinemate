const OrderSummary = ({ selectedSeats, activeMovie }) => {
  const totalAmount = selectedSeats.length * activeMovie.price;

  return (
    <div className="order-summary">
      <h3>Reservation Summary</h3>
      <p>
        Selected Movie: <strong>{activeMovie.title}</strong>
      </p>
      <p>
        Selected Seats:
        {selectedSeats.length > 0 ? (
          <span>{selectedSeats.sort((a, b) => a - b).join(", ")}</span>
        ) : (
          <span>Select a seat</span>
        )}
      </p>
      <p>
        Number of Tickets: <strong>{selectedSeats.length}</strong>
      </p>
      <p>
        Total Amount: <strong>{totalAmount} €</strong>
      </p>
    </div>
  );
};

export default OrderSummary;
