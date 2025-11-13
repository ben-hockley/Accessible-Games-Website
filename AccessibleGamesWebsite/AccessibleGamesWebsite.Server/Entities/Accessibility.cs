using System;

namespace AccessibleGamesWebsite.Server.Entities;

public class Accessibility
{
    public int AccessibilityId { get; set; }
    public required string AccessibilityTitle { get; set; }
    public required string AccessibilityDescription { get; set; }

}
