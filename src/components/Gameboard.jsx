import React, { useEffect, useState } from 'react';    
import scoreboard from './Scoreboard';
import { useEffect } from 'react';

function Gameboard() {
    const [cards, setCards] = useState([]);
    const [clicked, setClicked] = useState([]);
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);

    // function Card({ item, handleClick }) {
    //     return (
    //         <div onClick={() => handleClick(item.id)}>
    //             <img src={item.image} alt={item.name} />
    //             <p>{item.name}</p>
    //         </div>
    //     );

    // }


    useEffect(() => {
        fetch('https://pokeapi.co/api/v2/pokemon?limit=12')
            .then(response => response.json())
            .then(data => {
                const promises = data.results.map(pokemon => {
                    fetch(pokemon.url)
                        .then(response => response.json())
                       
                });
                Promise.all(promises)
                    .then(results => {
                        const formatted = results.map(p => ({
                            id: p.id,
                            name: p.name,
                            image: p.sprites.front_default
                        }));
                        setCards(shuffleArray(formatted));
                    });
            });
    }, []);

    const 