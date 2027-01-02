import './App.css'
import Header from './components/Header.jsx'
import CardGrid from './components/CardGrid.jsx'
import { useState } from 'react'


export default function App() { 
  const [pressedIds, setPressedIds] = useState([]);
  const [bestScore, setBestScore] = useState(0);

  function handleId(pokeId) {
  
    if(pressedIds.includes(pokeId)) {
      if(bestScore < pressedIds.length) {
        setBestScore(pressedIds.length)
        setPressedIds([]);
      } else {
        setPressedIds([]);        
      }

    } else {
      setPressedIds([...pressedIds, pokeId])
    }

  
  };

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
// 