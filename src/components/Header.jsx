export default function Header({ score, bestScore }) {
    return (
        <>
            <h1>PokeMon chase! 🗣️</h1>
            <p>Current score: {score}</p>
            <p>Best score: {bestScore}</p>
        </>
    );
};