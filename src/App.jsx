// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

//#####################################################################################




// import './App.css';

// function App() {
//   return (
//     <div className="app">
//       <h1>Travel Booking</h1>

//       <div className="card">
//         <img 
//           src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" 
//           alt="Maldives Beach" 
//           className="card-img"
//         />

//         <div className="card-content">
//           <h2>Maldives Getaway</h2>
//           <p>Enjoy a 5-day trip to the beautiful Maldives islands with beachside villas and water adventures.</p>
//           <h3>₹75,000 / person</h3>
//           <button>Book Now</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;






import './App.css';
import { useNavigate } from 'react-router-dom';

function App() {
  const navigate = useNavigate(); // hook to navigate to next page

  const goToBooking = () => {
    navigate('/book'); // this moves to booking page
  };

  return (
    <div className="app">
      <h1>Travel Booking</h1>

      <div className="card">
        <img 
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" 
          alt="Maldives Beach" 
          className="card-img"
        />

        <div className="card-content">
          <h2>Maldives Getaway</h2>
          <p>
            Enjoy a 5-day trip to the beautiful Maldives islands with beachside villas
            and water adventures.
          </p>
          <h3>₹75,000 / person</h3>
           <button className="book-btn" onClick={goToBooking}>Book Now</button>

        </div>
      </div>
    </div>
  );
}

export default App;
