import Card from "./Card.jsx";
import { useEffect, useState } from "react";

const cardsAvailable = [
    {
        id: 0,
        name: 'Musharna',
    },
    {
        id: 1,
        name: 'Pidove',
    },
    {
        id: 2,
        name: 'Roggenrola',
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

function arrRandomizer(arr) {
    const copy = [...arr];
    const result = copy.sort(() => Math.random() - 0.5);

    return result;
};



export default function CardGrid({ onCardClick }) {
    const [cards, setCards] = useState([]);

    useEffect(() => {
        Promise.all(
            cardsAvailable.map(pokemoncell  =>
                fetchData(pokemoncell.name.toLowerCase()))).then(answer => {
                    
                    const addedImages = cardsAvailable.map((pokemon, index) => ({
                        ...pokemon, image: answer[index]
                    }));
                    setCards(arrRandomizer(addedImages));
                });
    }, []);
  

    return (        
        cards.map((pokemon) => 
            <Card 
                key={pokemon.id}
                title={pokemon.name}
                src={pokemon.image}
                onCardClick={() => {
                    onCardClick(pokemon.id);
                    setCards(arrRandomizer(cards))
                }}
            />
        )
    );
};