using System.Net;
using Microsoft.VisualBasic;

namespace AccessibleGamesWebsite.Tests;

public class ReviewTests : IClassFixture<TestWebApplicationFactory>
{
    private readonly HttpClient _client;

    // Access token for authenticated requests, set after user login below
    private string _accessToken = "";

    public ReviewTests(TestWebApplicationFactory factory)
    {
        _client = factory.CreateClient();
        InitializeUserAsync().GetAwaiter().GetResult();
    }

    // Create a user and log in to get an access token for authenticated endpoints
    private async Task InitializeUserAsync()
    {
        var userData = new
        {
            email = "testuser@example.com",
            password = "Password123!"
        };

        // Register user
        await _client.PostAsJsonAsync("/register", userData);

        // Login user
        var loginResponse = await _client.PostAsJsonAsync("/login", userData);
        loginResponse.EnsureSuccessStatusCode();

        var loginJson = await loginResponse.Content.ReadFromJsonAsync<LoginResult>();
        _accessToken = loginJson?.AccessToken ?? throw new Exception("Login failed");
    }

    // Helper method to set the Authorization header with the access token
    private void AuthenticateClient()
    {
        _client.DefaultRequestHeaders.Authorization =
            new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", _accessToken);
    }

    [Fact]
    public async Task PostReview_ForGame1_ReturnsCreated()
    {
        // Arrange
        AuthenticateClient();

        var newReview = new
        {
            GameId = 1,
            Rating = 5,
            Description = "This game is awesome!",
            ReviewDate = DateOnly.FromDateTime(DateTime.UtcNow).ToString("yyyy-MM-dd")
        };

        // Act
        var response = await _client.PostAsJsonAsync("/api/reviews", newReview);

        // Assert
        response.EnsureSuccessStatusCode();
        Assert.Equal(System.Net.HttpStatusCode.Created, response.StatusCode);
        var createdReview = await response.Content.ReadFromJsonAsync<ReviewResponse>();
        Assert.NotNull(createdReview);
        Assert.Equal(1, createdReview.GameId);
        Assert.Equal("This game is awesome!", createdReview.Description);
    }

    [Fact]
    public async Task PostReview_UnauthorizedUser_ReturnsUnauthorized()
    {
        // Arrange
        var client = _client;

        // Do NOT log in or attach a Bearer token (simulate unauthorized user)
        var newReview = new
        {
            GameId = 1,
            Rating = 4,
            Description = "Should fail without auth",
            ReviewDate = DateOnly.FromDateTime(DateTime.UtcNow).ToString("yyyy-MM-dd")
        };

        // Act
        var response = await client.PostAsJsonAsync("/api/reviews", newReview);

        // Assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }
    //[Fact]
    // public async Task GetReviews_ByGameId_ReturnsOk()
    // {
    //     // Arrange
    //     var client = _client;

    //     // Act
    //     var response = await client.GetAsync("/api/reviews/game/1");
    //     Console.WriteLine(response);

    //     // Assert
    //     response.EnsureSuccessStatusCode(); // Expect 200 OK
    //     var reviews = await response.Content.ReadFromJsonAsync<List<ReviewResponse>>();
        

    //     Assert.NotNull(reviews);
    //     Assert.All(reviews, review =>
    //     {
    //         // Optional: check that GameId is indeed 1
    //         var gameIdProperty = review?.GetType().GetProperty("GameId");
    //         Assert.NotNull(gameIdProperty);
    //         Assert.Equal(1, gameIdProperty?.GetValue(review));
    //     });
    // }

    // Models

    // Response model for login
    public class LoginResult
    {
        public string? AccessToken { get; set; }
        public int ExpiresIn { get; set; }
    }

    // Response model for created review
    public class ReviewResponse
    {
        public int ReviewId { get; set; }
        public int GameId { get; set; }
        public int Rating { get; set; }
        public string Description { get; set; } = "";
        public string UserId { get; set; } = "";
        public string Username { get; set; } = "";
    }
}