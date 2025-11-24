using System;
using Microsoft.AspNetCore.Identity;

namespace AccessibleGamesWebsite.Server.Entities;

public class Review
{
    public int ReviewId { get; set; }
    public required DateOnly ReviewDate { get; set; }
    public required int Rating { get; set; }
    public required string Description { get; set; }

    // IdentityUser's Id, Foreign key.
    public required string UserId { get; set; } = "";
    public ApplicationUser? User { get; set; }
    public required int GameId { get; set; }
    //public Game? Game { get; set; } -> Add these when relational model is set up
}
