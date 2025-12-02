namespace AccessibleGamesWebsite.Server.Dtos;

public class CreateFeedbackDto
{
    public string? Name { get; set; }
    public string? Subject { get; set; }
    public string? Message { get; set; }
    // Optional fields to support legacy clients/tests that POST directly to the API
    public string? FeedbackDate { get; set; }
    public string? UserId { get; set; }
}
