export default function Header({ score, bestScore }) {
    return (
        <header className="header">
            <div className="h1">
                <h1>Pokemon! Memory Card Game ⭐</h1>
            </div>
            <div className="scoreWrapper">
                <p className="score scoreCurrent">Current score: {score}</p>
                <p className="score scoreBest">Best score: {bestScore}</p>
            </div>


        </header>
    );
};