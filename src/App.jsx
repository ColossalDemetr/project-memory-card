import './App.css'
import Header from './components/Header.jsx'
import CardGrid from './components/CardGrid.jsx'


export default function App() { 

  function handleId(pokeId) {
    console.log(pokeId)
  };

  return (
    <>
      <Header />
      <CardGrid 
        onCardClick={handleId}
      />
    </>

  );
};
// 