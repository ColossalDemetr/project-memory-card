import Card from "./Card.jsx";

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

export default function CardGrid() {
    return (        
        cardsAvailable.map(pokemon => 
            <Card 
                key={pokemon.id}
                title={pokemon.name}
            />
        )
    );
};