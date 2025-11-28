namespace AccessibleGamesWebsite.Server.Dtos;

public class GameWithAccessibilitiesDto
{
    public int GameId { get; set; }
    public required string GameName { get; set; }
    public required string Description { get; set; }
    public required string Thumbnail { get; set; }
    public required DateOnly ReleaseDate { get; set; }

    // Keep the original IDs if you want
    public required List<int> AccessibilitiesIds { get; set; }

    // Full objects for frontend
    public required List<AccessibilityDto> Accessibilities { get; set; }

    public required List<int> CategoryId { get; set; } 
    // You could add full category objects here later if needed
}

public class AccessibilityDto
{
    public int AccessibilityId { get; set; }
    public required string AccessibilityTitle { get; set; }
    public required string AccessibilityDescription { get; set; }
}