import './App.css'
import Header from './components/Header.jsx'
import CardGrid from './components/CardGrid.jsx'
import { useState } from 'react'
import { cardsAvailable } from './components/cardsAvailable.js'


export default function App() { 
  const [pressedIds, setPressedIds] = useState([]);
  const [bestScore, setBestScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  function handleId(pokeId) {
  
    if(pressedIds.includes(pokeId)) {
      if(bestScore < pressedIds.length) {
        setBestScore(pressedIds.length)
        setPressedIds([]);
      } else {
        setPressedIds([]);
      }
      setGameOver(true);
    } else {
      setPressedIds([...pressedIds, pokeId])

      if(pressedIds.length + 1 === cardsAvailable.length) {
        setGameOver(true);
        setBestScore(pressedIds.length + 1)

      };
    }
  };

  if(gameOver) {
    if(pressedIds.length === cardsAvailable.length) {
      return(
        <div className="gameOver win">
          <h1>Game over! You've won!</h1>
          <button 
            id='gameOver-btn' 
            onClick={() => { setGameOver(false); setPressedIds([]); }}>Play again
          </button>          
        </div>
      );
    } else {
      return(
        <div className="gameOver loss">
          <h1>Game over! You've lost!</h1>
          <button 
            id='gameOver-btn' 
            onClick={() => { setGameOver(false); setPressedIds([]); }}>Play again
          </button>
        </div>

      );
    }

  }

  return (
    <>
      <Header 
        score={pressedIds.length}
        bestScore={bestScore}
      />
      <div className="cards">
        <CardGrid
          onCardClick={handleId}
        />
      </div>

    </>

  );
};