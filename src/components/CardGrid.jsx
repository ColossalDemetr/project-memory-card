import Card from "./Card.jsx";
import { useEffect, useState } from "react";

const cardsAvailable = [
    {
        id: 0,
        name: 'Musharna'
    },
    {
        id: 1,
        name: 'Pidove'
    },
    {
        id: 2,
        name: 'Roggenrola'
    }
];

async function fetchData(pokeName) {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokeName}`)
        const data = await response.json();
        return data.sprites.other.home.front_shiny
    } catch (error) {
        console.log(error);
    };
};

export default function CardGrid({ onCardClick }) {
    const [links, setLinks] = useState([]);

    useEffect(() => {
        Promise.all(
            cardsAvailable.map(pokemoncell  =>
                fetchData(pokemoncell.name.toLowerCase()))).then(answer => setLinks(answer))
    }, []);
  

    return (        
        cardsAvailable.map((pokemon, index) => 
            <Card 
                key={pokemon.id}
                title={pokemon.name}
                src={links[index]}
                onCardClick={() => onCardClick(pokemon.id)}
            />
        )
    );
};