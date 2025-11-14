using System;

namespace AccessibleGamesWebsite.Server.Entities;

public class Review
{
    public int ReviewId { get; set; }
    public required DateOnly ReviewDate { get; set; }
    public required int Rating { get; set; }
    public required string Description { get; set; }
    public required int UserId { get; set; }
    //public User? User { get; set; } -> Add these when relational model is set up
    public required int GameId { get; set; }
    //public Game? Game { get; set; } -> Add these when relational model is set up
}
