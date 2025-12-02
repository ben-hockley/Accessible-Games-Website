using System;

namespace AccessibleGamesWebsite.Server.Entities;

public class Feedback
{
    public int FeedbackId { get; set; }
    public required string Name { get; set; }
    public required string Subject { get; set; }
    public required string Message { get; set; }
    public required DateOnly FeedbackDate { get; set; }
    public required string UserId { get; set; }
}
