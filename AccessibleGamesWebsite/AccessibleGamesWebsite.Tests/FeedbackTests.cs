using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using AccessibleGamesWebsite.Server.Dtos;
using AccessibleGamesWebsite.Server.Entities;

namespace AccessibleGamesWebsite.Tests;

public class FeedbackTests : IClassFixture<TestWebApplicationFactory>
{
    private readonly TestWebApplicationFactory _factory;

    public FeedbackTests(TestWebApplicationFactory factory)
    {
        _factory = factory;
    }

    [Fact]
    public void CreateFeedbackDto_AllowsNullsAndSetsProperties()
    {
        var dto = new CreateFeedbackDto();
        Assert.Null(dto.Name);
        Assert.Null(dto.Subject);
        Assert.Null(dto.Message);
        Assert.Null(dto.FeedbackDate);
        Assert.Null(dto.UserId);

        dto.Name = "Alice";
        dto.Subject = "Hello";
        dto.Message = "This is feedback";
        dto.FeedbackDate = "2025-12-01";
        dto.UserId = "user-123";

        Assert.Equal("Alice", dto.Name);
        Assert.Equal("Hello", dto.Subject);
        Assert.Equal("This is feedback", dto.Message);
        Assert.Equal("2025-12-01", dto.FeedbackDate);
        Assert.Equal("user-123", dto.UserId);
    }

    [Fact]
    public async Task Post_PluralEndpoint_CreatesFeedback_WithProvidedDateAndUserId()
    {
        using var client = _factory.CreateClient();

        var dto = new CreateFeedbackDto
        {
            Name = "Tester",
            Subject = "Subject X",
            Message = "Message body",
            FeedbackDate = "2025-12-01",
            UserId = "legacy-user-1"
        };

        var resp = await client.PostAsJsonAsync("/api/feedbacks/", dto);
        Assert.Equal(HttpStatusCode.Created, resp.StatusCode);

        var json = await resp.Content.ReadAsStringAsync();
        using var doc = JsonDocument.Parse(json);
        var root = doc.RootElement;

        Assert.Equal("Tester", root.GetProperty("name").GetString());
        Assert.Equal("Subject X", root.GetProperty("subject").GetString());
        Assert.Equal("Message body", root.GetProperty("message").GetString());
        // DateOnly serializes as yyyy-MM-dd
        Assert.Equal("2025-12-01", root.GetProperty("feedbackDate").GetString());
        Assert.Equal("legacy-user-1", root.GetProperty("userId").GetString());

        // ensure GET all returns at least this item
        var getAll = await client.GetAsync("/api/feedbacks/");
        Assert.Equal(HttpStatusCode.OK, getAll.StatusCode);
        var listText = await getAll.Content.ReadAsStringAsync();
        Assert.Contains("Tester", listText);
    }

    [Fact]
    public async Task Post_PluralEndpoint_ReturnsBadRequest_WhenMissingFields()
    {
        using var client = _factory.CreateClient();

        var dto = new CreateFeedbackDto
        {
            Name = "Incomplete",
            Subject = "",
            Message = null
        };

        var resp = await client.PostAsJsonAsync("/api/feedbacks/", dto);
        Assert.Equal(HttpStatusCode.BadRequest, resp.StatusCode);
        var text = await resp.Content.ReadAsStringAsync();
        Assert.Contains("required", text, StringComparison.OrdinalIgnoreCase);
    }

    [Fact]
    public async Task Singular_Post_WithoutAuth_ReturnsUnauthorized()
    {
        using var client = _factory.CreateClient();

        var dto = new CreateFeedbackDto
        {
            Name = "NoAuth",
            Subject = "S",
            Message = "M"
        };

        var resp = await client.PostAsJsonAsync("/api/feedback/", dto);
        // Endpoint is protected by [Authorize] — should return 401
        Assert.Equal(HttpStatusCode.Unauthorized, resp.StatusCode);
    }

    [Fact]
    public async Task PutAndDelete_PluralEndpoint_UpdateThenDeleteLifecycle()
    {
        using var client = _factory.CreateClient();

        // Create first
        var dto = new CreateFeedbackDto
        {
            Name = "Lifecycle",
            Subject = "Initial",
            Message = "Original",
            UserId = "lc-user",
            FeedbackDate = "2025-01-01"
        };

        var createResp = await client.PostAsJsonAsync("/api/feedbacks/", dto);
        Assert.Equal(HttpStatusCode.Created, createResp.StatusCode);
        var createdJson = await createResp.Content.ReadAsStringAsync();
        using var doc = JsonDocument.Parse(createdJson);
        var created = doc.RootElement;
        var id = created.GetProperty("feedbackId").GetInt32();

        // Update via PUT
        var updated = new Feedback
        {
            FeedbackId = id,
            Name = "Lifecycle",
            Subject = "Updated",
            Message = "Changed",
            FeedbackDate = DateOnly.Parse("2025-02-02"),
            UserId = "lc-user"
        };

        var putResp = await client.PutAsJsonAsync($"/api/feedbacks/{id}", updated);
        Assert.Equal(HttpStatusCode.OK, putResp.StatusCode);

        // GET by id returns updated
        var getResp = await client.GetAsync($"/api/feedbacks/{id}");
        Assert.Equal(HttpStatusCode.OK, getResp.StatusCode);
        var getJson = await getResp.Content.ReadAsStringAsync();
        Assert.Contains("Updated", getJson);

        // Delete
        var delResp = await client.DeleteAsync($"/api/feedbacks/{id}");
        Assert.Equal(HttpStatusCode.OK, delResp.StatusCode);

        // Now GET should return 404
        var afterGet = await client.GetAsync($"/api/feedbacks/{id}");
        Assert.Equal(HttpStatusCode.NotFound, afterGet.StatusCode);
    }

    [Fact]
    public async Task Get_NonExistent_ReturnsNotFound()
    {
        using var client = _factory.CreateClient();
        var resp = await client.GetAsync("/api/feedbacks/999999");
        Assert.Equal(HttpStatusCode.NotFound, resp.StatusCode);
    }
}


