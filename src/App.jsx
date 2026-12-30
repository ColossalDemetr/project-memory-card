import './App.css'
import Header from './components/Header.jsx'
import CardGrid from './components/CardGrid.jsx'
import { useState } from 'react'


export default function App() { 
  const [pressedIds, setPressedIds] = useState([]);

  function handleId(pokeId) {
  
    if(pressedIds.includes(pokeId)) {
      setPressedIds([]);
    } else {
      setPressedIds([...pressedIds, pokeId])
    }

  
  };

  return (
    <>
      <Header 
        score={pressedIds.length}
      />
      <CardGrid 
        onCardClick={handleId}
      />
    </>

  );
};
// 