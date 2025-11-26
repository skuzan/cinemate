# 🎬 Cinemate – Cinema Seat Reservation App

Cinemate is a simple React application that simulates a cinema ticket reservation system.  
Users can select a movie, choose available seats, and see a live summary of their booking, including total price.

---

## ✨ Features

- Select a movie from a movie list
- Visual cinema layout with 8×8 seat grid (64 seats)
- Occupied seats are blocked and cannot be selected
- Click to select/deselect seats
- Automatic reset of selected seats when the movie changes
- Live order summary:
  - Selected movie
  - Selected seat numbers
  - Ticket count
  - Total amount (based on movie price)

---

## 🧰 Tech Stack

- **React** (functional components & hooks)
- **JavaScript (ES6+)**
- **CSS** for styling

---

## 📁 Project Structure (suggested)

```bash
src/
  components/
    MoviePicker.jsx
    Cinema.jsx
    OrderSummary.jsx
  constants/
    movies.js
  App.jsx
  App.css
  index.js

  🚀 Getting Started

  1. Clone the repository
  git clone <your-repo-url>
cd <your-repo-folder>

2. Install dependencies

npm install

3. Start the development server
npm start
The app will usually be available at:
http://localhost:3000￼


🔍 How It Works

const [activeMovie, setActiveMovie] = useState(MOVIES[0]);
const [selectedSeats, setSelectedSeats] = useState([]);

	•	activeMovie – currently selected movie object (from MOVIES)
	•	selectedSeats – array of selected seat IDs (numbers)

Handling Seat Clicks

const handleSeatClick = (seatId) => {
  const isSelected = selectedSeats.includes(seatId);
  if (isSelected) {
    const newSeats = selectedSeats.filter((id) => id !== seatId);
    setSelectedSeats(newSeats);
  } else {
    setSelectedSeats([...selectedSeats, seatId]);
  }
};

Reset Seats on Movie Change

useEffect(() => {
  setSelectedSeats([]);
}, [activeMovie]);

Total Price Calculation

const totalAmount = selectedSeats.length * activeMovie.price;

```
