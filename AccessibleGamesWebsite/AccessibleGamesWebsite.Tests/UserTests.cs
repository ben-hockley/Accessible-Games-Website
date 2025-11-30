using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;
using System.Net.Http.Json;
using AccessibleGamesWebsite.Server;

namespace AccessibleGamesWebsite.Tests;

public class UserTests : IClassFixture<TestWebApplicationFactory>
{
     private readonly TestWebApplicationFactory _factory;

    public UserTests(TestWebApplicationFactory factory)
    {
        _factory = factory;
    }

    [Fact]
    public async Task RegisterUser_WithValidData_ReturnsSuccess()
    {
        // Arrange
        // Create an HTTP client to send requests to the test server
        var client = _factory.CreateClient(new WebApplicationFactoryClientOptions
        {
            AllowAutoRedirect = false
        });

        // Prepare registration data
        var registerData = new
        {
            email = "testuser@example.com",
            password = "Password123!"
        };

        // Act
        // Send a POST request to the /register endpoint with the registration data
        var response = await client.PostAsJsonAsync("/register", registerData);

        // Assert
        // Verify that the response indicates success (e.g., HTTP 200 OK)
        response.EnsureSuccessStatusCode();
        
    }

    [Fact]
    public async Task RegisterUser_WithExistingEmail_ReturnsConflict()
    {
        // Arrange
        var client = _factory.CreateClient(new WebApplicationFactoryClientOptions
        {
            AllowAutoRedirect = false
        });

        // Prepare registration data
        var registerData = new
        {
            email = "testuser@local.test",
            password = "Password123!"
        }; 
        // First registration attempt
        await client.PostAsJsonAsync("/register", registerData);

        // Second registration attempt with the same email
        var response = await client.PostAsJsonAsync("/register", registerData);

        // Assert
        Assert.Equal(System.Net.HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task RegisterUser_WithInvalidData_ReturnsBadRequest()
    {
        // Arrange

        // Create an HTTP client to send requests to the test server
        var client = _factory.CreateClient(new WebApplicationFactoryClientOptions
        {
            AllowAutoRedirect = false
        });

        // Prepare invalid registration data (e.g., missing password)
        var registerData = new
        {
            email = "test@example.com",
            password = "a" // Empty password
        };

        // Act
        // Send a POST request to the /register endpoint with the invalid registration data
        var response = await client.PostAsJsonAsync("/register", registerData);
        
        // Assert
        // Verify that the response indicates a bad request (e.g., HTTP 400 Bad Request)
        Assert.Equal(System.Net.HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task LoginUser_WithValidCredentials_ReturnsSuccess()
    {
        // Arrange
        var client = _factory.CreateClient(new WebApplicationFactoryClientOptions
        {
            AllowAutoRedirect = false
        });

        // Prepare login data
        // This user should already be registered from the TestWebApplicationFactory seed data
        var loginData = new
        {
            email = "testuser@local.test",
            password = "Password123!"
        };

        // Act
        var response = await client.PostAsJsonAsync("/login", loginData);

        // Assert
        response.EnsureSuccessStatusCode();
    }

    [Fact]
    public async Task LoginUser_WithInvalidCredentials_ReturnsUnauthorized()
    {
        // Arrange
        var client = _factory.CreateClient(new WebApplicationFactoryClientOptions
        {
            AllowAutoRedirect = false
        });

        // Prepare invalid login data
        // This user should already be registered from previous test LoginUser_WithValidCredentials_ReturnsSuccess()
        var loginData = new
        {
            email = "testuser@local.test",
            password = "WrongPassword!"
        };

        // Act
        var response = await client.PostAsJsonAsync("/login", loginData);

        // Assert
        Assert.Equal(System.Net.HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task LogoutUser_AfterLogin_ReturnsSuccess()
    {
        // Arrange
    var client = _factory.CreateClient(new WebApplicationFactoryClientOptions
    {
        AllowAutoRedirect = false
    });

    var loginData = new
    {
        email = "testuser@local.test",
        password = "Password123!"
    };
    // Login user
    var loginResponse = await client.PostAsJsonAsync("/login", loginData);
    loginResponse.EnsureSuccessStatusCode();

    // Extract access token
    var loginJson = await loginResponse.Content.ReadFromJsonAsync<LoginResult>();
    Assert.NotNull(loginJson?.AccessToken);

    // Set Authorization: Bearer <token>
    client.DefaultRequestHeaders.Authorization =
        new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", loginJson.AccessToken);

    // Act: call logout
    var logoutResponse = await client.PostAsync("/logout", null);

    // Assert
    logoutResponse.EnsureSuccessStatusCode();
    }
}

public class LoginResult
{
    public string? AccessToken { get; set; }
    public int ExpiresIn { get; set; }
}