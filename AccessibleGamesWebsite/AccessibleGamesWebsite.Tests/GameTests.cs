using System.Net;
using AccessibleGamesWebsite.Server.Dtos;
using Microsoft.AspNetCore.Mvc.Testing;
using AccessibleGamesWebsite.Server.Entities;
namespace AccessibleGamesWebsite.Tests;

public class GameTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly WebApplicationFactory<Program> _factory;

    public GameTests(WebApplicationFactory<Program> factory)
    {
        _factory = factory;
    }

    
    private HttpClient CreateClient() => _factory.CreateClient(new WebApplicationFactoryClientOptions
        {
            AllowAutoRedirect = false
        });


    // Test to verify that the GET /api/games/ endpoint returns a list of games with expected properties
    [Fact]
    public async Task GetAllGames_ReturnsListOfGames()
    {
        // Arrange
        var client = CreateClient();

        // Act
        var response = await client.GetAsync("/api/games/");
        response.EnsureSuccessStatusCode();
        
        var games = await response.Content.ReadFromJsonAsync<List<GameWithAccessibilitiesDto>>();

        // Assert
        Assert.NotNull(games);
        Assert.NotEmpty(games);
        Assert.All(games, game => 
        {
            Assert.True(game.GameId > 0);
            Assert.False(string.IsNullOrEmpty(game.GameName));
        });
    }

    [Fact]

    // Test to verify that the GET /api/games/{id} endpoint returns the correct game for a valid ID
    public async Task GetGameById_WithValidId_ReturnsGame()
    {
        // Arrange
        var client = CreateClient();

        // Use first game from GET all
        var allGames = await client.GetFromJsonAsync<List<GameWithAccessibilitiesDto>>("/api/games/");
        Assert.NotNull(allGames);
        Assert.NotEmpty(allGames);

        int id = allGames.First().GameId;

        // Act
        var response = await client.GetAsync($"/api/games/{id}");
        response.EnsureSuccessStatusCode();

        var game = await response.Content.ReadFromJsonAsync<GameWithAccessibilitiesDto>();

        // Assert
        Assert.NotNull(game);
        Assert.Equal(id, game.GameId);
    }

    // Test get game by id with invalid id
    [Fact]
    public async Task GetGameById_WithInvalidId_ReturnsNotFound()
    {
        // Arrange
        var client = CreateClient();

        // Act
        var response = await client.GetAsync("/api/games/999999");
        // Assert
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    // Test to verify that creating a new game works correctly
    [Fact]
    public async Task CreateGame_PostsAndReturnsCreatedGame()
    {
        // Arrange
        var client = CreateClient();
        var newGame = new Game
        {
            GameName = "Integration Test Game",
            Description = "Created by integration test",
            ReleaseDate = DateOnly.FromDateTime(DateTime.UtcNow.Date),
            AccessibilitiesIds = new List<int> { 1 },
            CategoryId = new List<int> { 1 },
            thumbnail = "it-thumbnail.png",
            trailer = "it-trailer.mp4"
        };

        // Act
        var response = await client.PostAsJsonAsync("/api/games/", newGame);
        response.EnsureSuccessStatusCode();

        var created = await response.Content.ReadFromJsonAsync<Game>();
        // Assert
        Assert.NotNull(created);
        Assert.Equal(newGame.GameName, created!.GameName);
        Assert.Equal(newGame.Description, created.Description);
        Assert.Equal(newGame.thumbnail, created.thumbnail);
    }


    // Test to verify that updating a game works correctly
    [Fact]
    public async Task UpdateGame_PutsAndReturnsUpdatedGame()
    {
        // Arrange
        var client = CreateClient();

        var newGame = new Game
        {
            GameName = "To Update",
            Description = "Original",
            ReleaseDate = DateOnly.FromDateTime(new DateTime(2023, 1, 1)),
            AccessibilitiesIds = new List<int> { 1 },
            CategoryId = new List<int> { 1 },
            thumbnail = "orig.png",
            trailer = "orig.mp4"
        };
        // Act
        var createResp = await client.PostAsJsonAsync("/api/games/", newGame);
        createResp.EnsureSuccessStatusCode();
        var created = await createResp.Content.ReadFromJsonAsync<Game>();
        Assert.NotNull(created);

        var updated = new Game
        {
            GameName = "Updated Name",
            Description = "Updated Desc",
            ReleaseDate = DateOnly.FromDateTime(new DateTime(2024, 1, 1)),
            AccessibilitiesIds = new List<int> { 1, 2 },
            CategoryId = new List<int> { 1 },
            thumbnail = "updated.png",
            trailer = "updated.mp4"
        };

        var putResp = await client.PutAsJsonAsync($"/api/games/{created!.GameId}", updated);
        putResp.EnsureSuccessStatusCode();
        var updatedResp = await putResp.Content.ReadFromJsonAsync<Game>();

        // Assert
        Assert.NotNull(updatedResp);
        Assert.Equal(updated.GameName, updatedResp!.GameName);
        Assert.Equal(updated.Description, updatedResp.Description);
    }

    [Fact]
    public async Task DeleteGame_DeletesAndSubsequentGetReturnsNotFound()
    {
        // Arrange
        var client = CreateClient();

        // create a game to delete
        var newGame = new Game
        {
            GameName = "To Delete",
            Description = "Temp",
            ReleaseDate = DateOnly.FromDateTime(DateTime.UtcNow.Date),
            AccessibilitiesIds = new List<int> { 1 },
            CategoryId = new List<int> { 1 },
            thumbnail = "del.png",
            trailer = "del.mp4"
        };

        var createResp = await client.PostAsJsonAsync("/api/games/", newGame);
        createResp.EnsureSuccessStatusCode();
        var created = await createResp.Content.ReadFromJsonAsync<Game>();
        Assert.NotNull(created);

        // Act
        var delResp = await client.DeleteAsync($"/api/games/{created!.GameId}");
        delResp.EnsureSuccessStatusCode();

        // Assert
        var getResp = await client.GetAsync($"/api/games/{created.GameId}");
        Assert.Equal(HttpStatusCode.NotFound, getResp.StatusCode);
    }

    // Create game and check for Location header
    [Fact]
    public async Task CreateGame_ReturnsCreatedStatusAndLocationHeader()
    {
        // Arrange
        var client = CreateClient();
        var newGame = new Game
        {
            GameName = "Location Test Game",
            Description = "Checks Location header",
            ReleaseDate = DateOnly.FromDateTime(DateTime.UtcNow.Date),
            AccessibilitiesIds = new List<int> { 1 },
            CategoryId = new List<int> { 1 },
            thumbnail = "loc-thumb.png",
            trailer = "loc-trailer.mp4"
        };

        // Act
        var response = await client.PostAsJsonAsync("/api/games/", newGame);

        // Assert
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        Assert.True(response.Headers.Location != null, "Expected Location header to be present");
        Assert.Contains("/api/games/", response.Headers.Location.ToString());
    }

    //Update non existent game
    [Fact]
    public async Task UpdateGame_NonExistentId_ReturnsNotFound()
    {
        // Arrange
        var client = CreateClient();
        var updated = new Game
        {
            GameName = "Nonexistent Update",
            Description = "Should not exist",
            ReleaseDate = DateOnly.FromDateTime(new DateTime(2024, 1, 1)),
            AccessibilitiesIds = new List<int> { 1 },
            CategoryId = new List<int> { 1 },
            thumbnail = "no.png",
            trailer = "no.mp4"
        };

        // Act
        var putResp = await client.PutAsJsonAsync($"/api/games/999999", updated);

        // Assert
        Assert.Equal(HttpStatusCode.NotFound, putResp.StatusCode);
    }

    //Delete non existent game
    [Fact]
    public async Task DeleteGame_NonExistentId_ReturnsNotFound()
    {
        // Arrange
        var client = CreateClient();

        // Act
        var delResp = await client.DeleteAsync($"/api/games/999999");

        // Assert
        Assert.Equal(HttpStatusCode.NotFound, delResp.StatusCode);
    }


}