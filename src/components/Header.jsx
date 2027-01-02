export default function Header({ score, bestScore }) {
    return (
        <header className="header">
            <div className="h1">
                <h1>Pokemon! Memory Card Game ⭐</h1>
            </div>
            <div className="scoreWrapper">
                <p>Current score: {score}</p>
                <p>Best score: {bestScore}</p>
            </div>


        </header>
    );
};