
function Scoreboard({ score, highScore }) {
    return (
        <div className="scoreboard">
            <div className="score-box">Score: {score}</div>
            <div className="score-box">Best: {highScore}</div>
        </div>
    );
}

export default Scoreboard;