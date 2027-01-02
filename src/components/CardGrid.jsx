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
    },
    {
        id: 3,
        name: 'Tranquill',
    },
    {
        id: 4,
        name: 'Herdier',
    },
    {
        id: 5,
        name: 'Lillipup',
    },
    {
        id: 6,
        name: 'Watchog',
    },
    {
        id: 7,
        name: 'Patrat',
    },
    {
        id: 8,
        name: 'Samurott',
    },
    {
        id: 9,
        name: 'Dewott',
    },
    {
        id: 10,
        name: 'Oshawott',
    }
];

async function fetchData(pokeName) {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokeName}`)
        const data = await response.json();
        return data.sprites.other.dream_world.front_default;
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