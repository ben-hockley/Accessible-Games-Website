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


}