


function scoreboard({score, highScore}) {
    return (
        <div className="scoreboard">
            <div className="score">Score: {score}</div>
            <div className="high-score">High Score: {highScore}</div>
        </div>
        
    )
}

export default scoreboard