using System.Net;
using System.Net.Http.Headers;
using AccessibleGamesWebsite.Server.Entities;
using Microsoft.AspNetCore.Mvc.Testing;

namespace AccessibleGamesWebsite.Tests;

public class FavouritesTests : IClassFixture<TestWebApplicationFactory>
{
    private readonly TestWebApplicationFactory _factory;
    private string _accessToken = "";

    public FavouritesTests(TestWebApplicationFactory factory)
    {
        _factory = factory;
        InitializeUserAsync().GetAwaiter().GetResult();
    }
    
    // Helper to log in and get access token
    private async Task InitializeUserAsync()
    {
        var client = _factory.CreateClient(new WebApplicationFactoryClientOptions
        {
            AllowAutoRedirect = false
        });

        var userData = new
        {
            email = "testuser@local.test",
            password = "Password123!"
        };

        var loginResponse = await client.PostAsJsonAsync("/login", userData);
        loginResponse.EnsureSuccessStatusCode();
        var loginJson = await loginResponse.Content.ReadFromJsonAsync<LoginResult>();
        _accessToken = loginJson?.AccessToken ?? throw new Exception("Login failed");
    }
    
    // Helper to clear all favourites for the test user
    private async Task ClearFavouritesAsync(HttpClient client)
    {
        var response = await client.DeleteAsync("/api/favourites/clear"); 
        response.EnsureSuccessStatusCode();
    }
    
    [Fact]
    public async Task GetFavourites_Unauthorized_WhenNotLoggedIn()
    {
        // Arrange
        var client = _factory.CreateClient();

        // Act
        var response = await client.GetAsync("/api/favourites");

        // Assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task GetFavourites_ReturnsFavourites_WhenLoggedIn()
    {
        // Arrange
        var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", _accessToken);

        // Act
        var response = await client.GetAsync("/api/favourites");

        // Assert
        response.EnsureSuccessStatusCode();
        var favourites = await response.Content.ReadFromJsonAsync<List<Favourite>>();
        Assert.NotNull(favourites);
        Assert.Empty(favourites);
    }
    
    [Fact]
    public async Task AddFavourite_WithoutAuth_ReturnsUnauthorized()
    {
        // Arrange
        var client = _factory.CreateClient();
        var payload = new { gameId = 1 };

        // Act
        var response = await client.PostAsJsonAsync("/api/favourites", payload);

        // Assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }
    
    [Fact]
    public async Task AddFavourite_Duplicate_ReturnsConflict()
    {
        // Arrange
        var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", _accessToken);

        var payload = new { gameId = 1 };

        // First add (success)
        var first = await client.PostAsJsonAsync("/api/favourites", payload);
        first.EnsureSuccessStatusCode();

        // Second add (should fail)
        var second = await client.PostAsJsonAsync("/api/favourites", payload);

        // Assert
        Assert.Equal(HttpStatusCode.Conflict, second.StatusCode);
    }
    
    [Fact]
    public async Task AddFavourite_GameDoesNotExist_ReturnsNotFound()
    {
        // Arrange
        var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", _accessToken);

        // Assuming 9999 does not exist in Games table
        var payload = new { gameId = 9999 };

        // Act
        var response = await client.PostAsJsonAsync("/api/favourites", payload);

        // Assert
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
    
    [Fact]
    public async Task AddFavourite_Then_GetFavourites_ReturnsIt()
    {
        // Arrange
        var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", _accessToken);
        
        await ClearFavouritesAsync(client);

        var newFavourite = new { gameId = 1 }; // Assumes seeded game with ID = 1

        // Add a favourite
        var postResponse = await client.PostAsJsonAsync("/api/favourites", newFavourite);
        postResponse.EnsureSuccessStatusCode();

        // Act
        var getResponse = await client.GetAsync("/api/favourites");
        getResponse.EnsureSuccessStatusCode();

        var favourites = await getResponse.Content.ReadFromJsonAsync<List<Favourite>>();

        // Assert
        Assert.NotNull(favourites);
        var favourite = Assert.Single(favourites);            // returns the single element
        Assert.NotNull(favourite);                            // ensure element is not null
        Assert.NotNull(favourite.Game);                       // ensure Game is not null
        Assert.Equal(1, favourite.Game.GameId);
    }
    
    [Fact]
    public async Task DeleteFavourite_WithoutAuth_ReturnsUnauthorized()
    {
        // Arrange
        var client = _factory.CreateClient();

        // Act
        var response = await client.DeleteAsync("/api/favourites/1");

        // Assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }
    
    [Fact]
    public async Task DeleteFavourite_Existing_ReturnsNoContent()
    {
        // Arrange
        var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", _accessToken);

        // First add a favourite to delete later
        var payload = new { gameId = 1 };
        var addResponse = await client.PostAsJsonAsync("/api/favourites", payload);
        addResponse.EnsureSuccessStatusCode(); // should be 201

        // Act - Delete the favourite by gameId
        var deleteResponse = await client.DeleteAsync("/api/favourites/1");

        // Assert
        Assert.Equal(HttpStatusCode.NoContent, deleteResponse.StatusCode);

        // Verify item no longer appears in get
        var getResponse = await client.GetAsync("/api/favourites");
        getResponse.EnsureSuccessStatusCode();
        var favourites = await getResponse.Content.ReadFromJsonAsync<List<Favourite>>();
        Assert.NotNull(favourites);
        Assert.Empty(favourites);
    }
    
    [Fact]
    public async Task DeleteFavourite_NotFound_ReturnsNotFound()
    {
        // Arrange
        var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", _accessToken);

        // Act - Try deleting one that doesn't exist
        var response = await client.DeleteAsync("/api/favourites/999");

        // Assert
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}