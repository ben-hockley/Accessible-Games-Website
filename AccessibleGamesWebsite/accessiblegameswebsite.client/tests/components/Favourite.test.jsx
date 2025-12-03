import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FavouritesPage from "@/components/FavouritesPage.jsx";
import { useAuth } from "@/components/AuthenticationProvider.jsx";
import { useFavourites } from "@/hooks/useFavourites.js";
import { populateGameData } from "@/components/ui/GameCard.jsx";

// Mock hooks + GameCard behavior
jest.mock("@/components/AuthenticationProvider.jsx");
jest.mock("@/hooks/useFavourites.js");
jest.mock("@/components/ui/GameCard.jsx", () => ({
    __esModule: true,
    default: ({ game, onToggleFavourite }) => (
        <button
            data-testid={`fav-btn-${game.gameId}`}
            onClick={() => onToggleFavourite(game.gameId)}
        >
            {game.title}
        </button>
    ),
    populateGameData: jest.fn(),
}));

describe("FavouritesPage frontend tests", () => {

    test("shows login message when user is not logged in", () => {
        useAuth.mockReturnValue({ isLoggedIn: false });

        useFavourites.mockReturnValue({
            favourites: [],
            handleToggleFavourite: jest.fn(),
        });

        render(<FavouritesPage />);
        expect(screen.getByText(/please log in/i)).toBeInTheDocument();
    });

    test("shows favourite games when logged in", async () => {
        useAuth.mockReturnValue({ isLoggedIn: true, token: "mocktoken" });

        useFavourites.mockReturnValue({
            favourites: [{ gameId: 1 }],
            handleToggleFavourite: jest.fn(),
        });

        populateGameData.mockResolvedValue([
            { gameId: 1, title: "Halo Infinite" },
            { gameId: 2, title: "FIFA 22" }
        ]);

        render(<FavouritesPage />);

        await waitFor(() => {
            expect(screen.getByText("Halo Infinite")).toBeInTheDocument();
        });

        expect(screen.queryByText("FIFA 22")).not.toBeInTheDocument();
        expect(screen.getByText(/you have 1 favourite games/i)).toBeInTheDocument();
    });

    test("shows 'no favourites' message when list is empty", async () => {
        useAuth.mockReturnValue({ isLoggedIn: true, token: "mocktoken" });

        useFavourites.mockReturnValue({
            favourites: [],
            handleToggleFavourite: jest.fn(),
        });

        populateGameData.mockResolvedValue([
            { gameId: 1, title: "Halo Infinite" }
        ]);

        render(<FavouritesPage />);

        await waitFor(() =>
            expect(screen.getByText(/no favourite games found/i)).toBeInTheDocument()
        );
    });

    test("renders multiple favourite games", async () => {
        useAuth.mockReturnValue({ isLoggedIn: true, token: "mocktoken" });

        useFavourites.mockReturnValue({
            favourites: [{ gameId: 1 }, { gameId: 2 }],
            handleToggleFavourite: jest.fn(),
        });

        populateGameData.mockResolvedValue([
            { gameId: 1, title: "Halo Infinite" },
            { gameId: 2, title: "FIFA 22" },
        ]);

        render(<FavouritesPage />);

        await waitFor(() => {
            expect(screen.getByText("Halo Infinite")).toBeInTheDocument();
            expect(screen.getByText("FIFA 22")).toBeInTheDocument();
        });
    });


    test("clicking the heart removes a favourite", async () => {
        const toggleMock = jest.fn();

        useAuth.mockReturnValue({ isLoggedIn: true, token: "mocktoken" });

        useFavourites.mockReturnValue({
            favourites: [{ gameId: 1 }],
            handleToggleFavourite: toggleMock,
        });

        populateGameData.mockResolvedValue([
            { gameId: 1, title: "Halo Infinite" }
        ]);

        render(<FavouritesPage />);

        const favBtn = await screen.findByTestId("fav-btn-1");
        await userEvent.click(favBtn); // simulate clicking the unfavourite button

        expect(toggleMock).toHaveBeenCalledTimes(1);
        expect(toggleMock).toHaveBeenCalledWith(1);
    });

});
