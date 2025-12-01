using System.Net;
using System.Net.Http.Headers;
using AccessibleGamesWebsite.Server.Dtos;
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
}