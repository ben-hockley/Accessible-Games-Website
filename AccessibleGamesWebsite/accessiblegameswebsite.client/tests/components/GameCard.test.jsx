import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import GameCard, { mapAccessibilities, mapCategories } from '../../src/components/ui/GameCard';

beforeAll(() => {
    global.fetch = jest.fn((url, opts) =>
        Promise.resolve({
            ok: true,
            json: () => Promise.resolve([]),
        })
    );
});

afterEach(() => {
    if (global.fetch && global.fetch.mockClear) global.fetch.mockClear();
});

afterAll(() => {
    if (global.fetch && global.fetch.mockRestore) global.fetch.mockRestore();
    else delete global.fetch;
});
const renderWithRouter = (ui, options) => render(<MemoryRouter>{ui}</MemoryRouter>, options);

describe('GameCard component', () => {
    test('renders title, description, category and accessibility labels and release text', () => {
        const game = {
            gameId: 1,
            gameName: 'Test Game',
            description: 'A test description',
            categoryId: 1,
            accessibilitiesIds: [2],
            releaseDate: '2020-01-01T00:00:00.000Z'
        };

        renderWithRouter(<GameCard game={game} />);

        expect(screen.getByText(/Test Game/i)).toBeInTheDocument();
        expect(screen.getByText(/A test description/i)).toBeInTheDocument();

        const actionMatches = screen.getAllByText(/Action/i);
        expect(actionMatches.length).toBeGreaterThan(0);

        expect(screen.getByText(/Dexterity Impairment/i)).toBeInTheDocument();
        expect(screen.getByText(/Released:/i)).toBeInTheDocument();
    });

    test('renders image when imageUrls provided', () => {
        const game = {
            gameId: 2,
            gameName: 'Image Game',
            description: 'Has image',
        };
        const imageUrl = 'http://example.com/test-image.png';

        renderWithRouter(<GameCard game={game} imageUrls={[imageUrl]} />);

        const img = screen.getByAltText(/Image Game image/i);
        expect(img).toBeInTheDocument();
        expect(img).toHaveAttribute('src', imageUrl);
    });

    test('shows "No image" placeholder when no image available', () => {
        const game = {
            gameId: 3,
            gameName: 'No Image Game',
            description: 'No image here',
            thumbnail: null
        };

        renderWithRouter(<GameCard game={game} />);

        expect(screen.getByText(/^No image$/i)).toBeInTheDocument();
    });

    test('calls onToggleFavourite with game id when favourite button is clicked', () => {
        const game = {
            gameId: 42,
            gameName: 'Fav Game'
        };
        const onToggleFavourite = jest.fn();

        const { container } = renderWithRouter(<GameCard game={game} onToggleFavourite={onToggleFavourite} />);
        const btn = container.querySelector('button');
        expect(btn).toBeInTheDocument();

        fireEvent.click(btn);
        expect(onToggleFavourite).toHaveBeenCalledTimes(1);
        expect(onToggleFavourite).toHaveBeenCalledWith(42);
    });

    test('mapAccessibilities returns expected strings', () => {
        expect(mapAccessibilities(null)).toBe('');
        expect(mapAccessibilities(undefined)).toBe('');
        expect(mapAccessibilities(2)).toBe('Dexterity Impairment');
        expect(mapAccessibilities([1, 2])).toBe('Hearing Impairment, Dexterity Impairment');
    });

    test('mapCategories returns expected strings', () => {
        expect(mapCategories(null)).toBe('');
        expect(mapCategories(undefined)).toBe('');
        expect(mapCategories(1)).toBe('Action');
        expect(mapCategories([1, 6])).toBe('Action, Sports');
    });
});
