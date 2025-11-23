// javascript
import { useEffect, useState, useRef } from 'react';

function GameCard() {
    const [gameData, setGameData] = useState([]);
    const fetchedRef = useRef(false);

    useEffect(() => {
        if (fetchedRef.current) return;
        fetchedRef.current = true;
        populateGameData();
    }, []);

    const accessibilityLabels = new Map([
        [1, 'Hearing Impairment'],
        [2, 'Dexterity Impairment'],
        [3, 'Visual Impairment'],
        [4, 'Cognitive Impairment'],
        [5, 'Speech Impairment']
    ]);

    const categoryLabels = new Map([
        [1, 'Action'],
        [2, 'Adventure'],
        [3, 'RPG'],
        [4, 'Simulation'],
        [5, 'Strategy'],
        [6, 'Sports']
    ]);

    const mapAccessibilities = (ids) => {
        if (ids == null) return '';
        const arr = Array.isArray(ids) ? ids : [ids];
        return arr
            .map(id => accessibilityLabels.get(Number(id)))
            .filter(Boolean)
            .join(', ');
    };

    const mapCategories = (ids) => {
        if (ids == null) return '';
        const arr = Array.isArray(ids) ? ids : [ids];
        return arr
            .map(id => categoryLabels.get(Number(id)))
            .filter(Boolean)
            .join(', ');
    };

    return (
        <div>
            <h3>Game Cards</h3>
            {gameData.map(game => (
                <div className="GameCard" key={game.gameId}>
                    <p>Game Name: {game.gameName}</p>
                    <p>Game Description: {game.description}</p>
                    <p>Release Date: {game.releaseDate}</p>
                    <p>Accessibilities: {mapAccessibilities(game.accessibilitiesIds)}</p>
                    <p>Categories: {mapCategories(game.categoryId)}</p>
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
