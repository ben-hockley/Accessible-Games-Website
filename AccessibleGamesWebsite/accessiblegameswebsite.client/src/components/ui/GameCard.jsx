import {useEffect, useState, useRef} from 'react';

function GameCard () {
    const [gameData, setGameData] = useState([]);
    const fetchedRef = useRef(false)
    
    useEffect(() => {
        if (fetchedRef.current) return;
        fetchedRef.current = true;
        populateGameData();
    }, [])


    return (
        <div>
            <h3>Game Cards</h3>
            {gameData.map(game => (
                <div className ="GameCard" key={game.gameId}>
                    <p>Game ID: {game.gameId}</p>   
                    <p>Game Name: {game.gameName}</p>
                    <p>Game Description: {game.description}</p>
                    <p>Release Date: {game.releaseDate}</p>
                    <p>Accessibilities: {game.accessibilitiesIds}</p>
                    <p>Categories: {game.categoryId}</p>
                </div>
            ))}
        </div>
    );
    
    async function populateGameData() {
        const response = await fetch('http://localhost:5290/api/games');
        const data = await response.json();
        setGameData(data);
        }
}

export default GameCard;