import GameReviewsContainer from "./ui/ReviewsContainer";

function SandboxPage({ dark }) {

    const exampleGameId = 1; // Example game ID for the sandbox page

    return (
        <div className="p-10">
        <h1>Sandbox Page</h1>
        <p>This is a sandbox page for testing and experimentation.</p>

        <GameReviewsContainer dark={dark} gameId={exampleGameId} />
        </div>
    );
}

export default SandboxPage;