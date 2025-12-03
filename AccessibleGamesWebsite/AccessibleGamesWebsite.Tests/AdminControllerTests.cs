using System.Net;
using System.Net.Http;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.AspNetCore.Authentication;
using Xunit;

namespace AccessibleGamesWebsite.Tests;

public class AdminControllerTests
{
    private readonly TestWebApplicationFactory _factory = new TestWebApplicationFactory();

    private HttpClient CreateClientWithTestAuth()
    {
        var configuredFactory = _factory.WithWebHostBuilder(builder =>
        {
            builder.ConfigureServices(services =>
            {
                services.AddAuthentication(options =>
                    {
                        options.DefaultAuthenticateScheme = "Test";
                        options.DefaultChallengeScheme = "Test";
                    })
                    .AddScheme<AuthenticationSchemeOptions, TestAuthHandler>("Test", options => { });
            });
        });

        return configuredFactory.CreateClient();
    }

    [Fact]
    public async Task Get_AdminEndpoint_ReturnsOk_ForAdmin()
    {
        var client = CreateClientWithTestAuth();
        var request = new HttpRequestMessage(HttpMethod.Get, "/Admin");
        request.Headers.Add("X-Role", "Admin");

        var response = await client.SendAsync(request);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var content = await response.Content.ReadAsStringAsync();
        Assert.Contains("Welcome, Admin!", content);
    }

    [Fact]
    public async Task Get_AdminEndpoint_ReturnsForbidden_ForAuthenticatedNonAdmin()
    {
        var client = CreateClientWithTestAuth();
        var request = new HttpRequestMessage(HttpMethod.Get, "/Admin");
        request.Headers.Add("X-Role", "User");

        var response = await client.SendAsync(request);

        Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
    }
}