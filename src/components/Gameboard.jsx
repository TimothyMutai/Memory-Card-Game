import React, { useEffect, useState } from 'react';
import Scoreboard from './Scoreboard';
import Card from './Card';

function Gameboard() {
    const [cards, setCards] = useState([]);
    const [clicked, setClicked] = useState([]);
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);

    const shuffleArray = (array) => {
        return [...array].sort(() => Math.random() - 0.5);
    };

    useEffect(() => {
        fetch('https://pokeapi.co/api/v2/pokemon?limit=12')
            .then(res => res.json())
            .then(data => {
                const promises = data.results.map(pokemon =>
                    fetch(pokemon.url).then(res => res.json())
                );

                Promise.all(promises).then(results => {
                    const formatted = results.map(p => ({
                        id: p.id,
                        name: p.name,
                        image: p.sprites.front_default
                    }));

                    setCards(shuffleArray(formatted));
                });
            });
    }, []);

    const handleClick = (id) => {
        if (clicked.includes(id)) {
            setScore(0);
            setClicked([]);
        } else {
            const newScore = score + 1;
            setScore(newScore);
            setClicked([...clicked, id]);

            if (newScore > highScore) {
                setHighScore(newScore);
            }
        }

        setCards(shuffleArray(cards));
    };

    return (
        <div className="card-grid">
            <Scoreboard score={score} highScore={highScore} />

            <div style={{ display: "flex", flexWrap: "wrap" }}>
                {cards.map(card => (
                    <Card key={card.id} item={card} handleClick={handleClick} />
                ))}
            </div>
        </div>
    );
}

export default Gameboard;