import { useState } from 'react';
import Scoreboard from './components/Scoreboard';
import Gameboard from './components/Gameboard';

function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [cards, setCards] = useState([]);


  return (
    <>
      <h1 className='header-title'>Memory Card Game</h1>
      <div className="scoreboard-container">
        <Scoreboard />
      </div>
      <div className="gameboard-conatiner">
        <Gameboard/>
      </div>
      
    </>
  )
}

export default App;