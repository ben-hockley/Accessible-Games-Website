using System.Net;
using Microsoft.AspNetCore.Mvc.Testing;
namespace AccessibleGamesWebsite.Tests;

public class ReviewTests : IClassFixture<TestWebApplicationFactory>
{
    private readonly TestWebApplicationFactory _factory;

    // Access token for authenticated requests, set after user login below
    private string _accessToken = "";

    public ReviewTests(TestWebApplicationFactory factory)
    {
        _factory = factory;
        InitializeUserAsync().GetAwaiter().GetResult();
    }

    // Create a user and log in to get an access token for authenticated endpoints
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

        // Login user
        var loginResponse = await client.PostAsJsonAsync("/login", userData);
        loginResponse.EnsureSuccessStatusCode();

        var loginJson = await loginResponse.Content.ReadFromJsonAsync<LoginResult>();
        _accessToken = loginJson?.AccessToken ?? throw new Exception("Login failed");
    }

    [Fact]
    public async Task GetAllReviews_ReturnsOk()
    {
        // Arrange
        var client = _factory.CreateClient();

        // Act
        var response = await client.GetAsync("/api/reviews/");

        // Assert
        response.EnsureSuccessStatusCode(); // Expect 200 OK
        var reviews = await response.Content.ReadFromJsonAsync<List<ReviewResponse>>();
        Assert.NotNull(reviews);
        Assert.NotEmpty(reviews); // Assuming there is at least one review in seeded data
    }    

    [Fact]
    public async Task PostReview_ForGame2_ReturnsCreated()
    {
        // Arrange
        // Authenticate client
        var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", _accessToken);

        var newReview = new
        {
            GameId = 2,
            Rating = 5,
            Description = "This game is awesome!",
            ReviewDate = DateOnly.FromDateTime(DateTime.UtcNow).ToString("yyyy-MM-dd")
        };

        // Act
        var response = await client.PostAsJsonAsync("/api/reviews", newReview);

        // Assert
        response.EnsureSuccessStatusCode();
        Assert.Equal(System.Net.HttpStatusCode.Created, response.StatusCode);
        var createdReview = await response.Content.ReadFromJsonAsync<ReviewResponse>();
        Assert.NotNull(createdReview);
        Assert.Equal(2, createdReview.GameId);
        Assert.Equal("This game is awesome!", createdReview.Description);
    }

    [Fact]
    public async Task PostReview_UnauthorizedUser_ReturnsUnauthorized()
    {
        // Arrange
        var client = _factory.CreateClient();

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
    [Fact]
    public async Task GetReviews_ByGameId_ReturnsOk()
    {
        // Arrange
        var client = _factory.CreateClient();

        // Act
        var response = await client.GetAsync("/api/reviews/game/1");
        Console.WriteLine(response);

        // Assert
        response.EnsureSuccessStatusCode(); // Expect 200 OK
        var reviews = await response.Content.ReadFromJsonAsync<List<ReviewResponse>>();
        

        Assert.NotNull(reviews);
        Assert.All(reviews, review =>
        {
            // Optional: check that GameId is indeed 1
            var gameIdProperty = review?.GetType().GetProperty("GameId");
            Assert.NotNull(gameIdProperty);
            Assert.Equal(1, gameIdProperty?.GetValue(review));
        });
    }

    [Fact]
    public async Task GetReviews_ByInvalidGameId_ReturnsNotFound()
    {
        // Arrange
        var client = _factory.CreateClient();

        // Act
        var response = await client.GetAsync("/api/reviews/game/9999"); // Assuming 9999 is invalid

        // Assert
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact]
    public async Task GetReviews_ByCurrentUser_ReturnsOk()
    {
        // Arrange
        var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", _accessToken);

        // Act
        var response = await client.GetAsync("/api/reviews/user/");

        // Assert
        response.EnsureSuccessStatusCode(); // Expect 200 OK
        var reviews = await response.Content.ReadFromJsonAsync<List<ReviewResponse>>();

        Assert.NotNull(reviews);
        Assert.All(reviews, review =>
        {
            // Optional: check that UserId matches the logged-in user
            var userIdProperty = review?.GetType().GetProperty("UserId");
            Assert.NotNull(userIdProperty);
        });
    }

    [Fact]
    public async Task GetReviews_ByCurrentUser_Unauthorized_ReturnsUnauthorized()
    {
        // Arrange
        var client = _factory.CreateClient();

        // Act
        var response = await client.GetAsync("/api/reviews/user/");

        // Assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task PostReview_InvalidData_ReturnsBadRequest()
    {
        // Arrange
        var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", _accessToken);

        var invalidReview = new
        {
            GameId = -1, // Invalid GameId
            Rating = 6,  // Invalid Rating (assuming max is 5)
            Description = "", // Empty description
            ReviewDate = "invalid-date" // Invalid date format
        };

        // Act
        var response = await client.PostAsJsonAsync("/api/reviews", invalidReview);

        // Assert
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task PutReview_UpdateExistingReview_ReturnsOk()
    {
        // Arrange
        var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", _accessToken);

        var updatedReview = new
        {
            GameId = 1,
            Rating = 3,
            Description = "Updated review description",
            ReviewDate = DateOnly.FromDateTime(DateTime.UtcNow).ToString("yyyy-MM-dd")
        };

        // Act
        var response = await client.PutAsJsonAsync("/api/reviews/1", updatedReview); // Assuming review with ID 1 exists

        // Assert
        response.EnsureSuccessStatusCode();
        var reviewResponse = await response.Content.ReadFromJsonAsync<ReviewResponse>();
        Assert.NotNull(reviewResponse);
        Assert.Equal("Updated review description", reviewResponse.Description);
    }

    [Fact]
    public async Task PutReview_UnauthorizedUser_ReturnsUnauthorized()
    {
        // Arrange
        var client = _factory.CreateClient();

        var updatedReview = new
        {
            GameId = 1,
            Rating = 3,
            Description = "Should not update",
            ReviewDate = DateOnly.FromDateTime(DateTime.UtcNow).ToString("yyyy-MM-dd")
        };

        // Act
        var response = await client.PutAsJsonAsync("/api/reviews/1", updatedReview);

        // Assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task DeleteReview_ForGame2_RemovesReview_ReturnsNoContent()
    {
        // Arrange
        // authenticate client
        var client = _factory.CreateClient();
        client.DefaultRequestHeaders.Authorization =
            new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", _accessToken);

        // Create a review to delete
        var newReview = new
        {
            GameId = 3,
            Rating = 4,
            Description = "Temporary review to be deleted",
            ReviewDate = DateOnly.FromDateTime(DateTime.UtcNow).ToString("yyyy-MM-dd")
        };

        var createResp = await client.PostAsJsonAsync("/api/reviews", newReview);
        createResp.EnsureSuccessStatusCode();
        Assert.Equal(HttpStatusCode.Created, createResp.StatusCode);

        var created = await createResp.Content.ReadFromJsonAsync<ReviewResponse>();
        Assert.NotNull(created);
        var reviewId = created!.ReviewId;

        // Act
        var deleteResp = await client.DeleteAsync($"/api/reviews/{reviewId}");

        // Assert
        // delete returned NoContent and review no longer present
        Assert.Equal(System.Net.HttpStatusCode.NoContent, deleteResp.StatusCode);

        var getAllResp = await client.GetAsync("/api/reviews/");
        getAllResp.EnsureSuccessStatusCode();
        var reviews = await getAllResp.Content.ReadFromJsonAsync<List<ReviewResponse>>();
        Assert.NotNull(reviews);
        Assert.DoesNotContain(reviews, r => r.ReviewId == reviewId);
    }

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