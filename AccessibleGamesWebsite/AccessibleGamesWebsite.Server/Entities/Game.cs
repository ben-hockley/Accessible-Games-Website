using System;

namespace AccessibleGamesWebsite.Server.Entities;

public class Game
{
    public int GameId { get; set; }
    public required string GameName { get; set; }
    public required string Description { get; set; }
    public required DateOnly ReleaseDate { get; set; }
    public required List<int> AccessibilitiesIds { get; set; } // Potentially add a optional List<Accessibility> Accessibilities { get; set; } if possible?
    
    //public Accessibility? Accessibility { get; set; } -> Add these when relational model is set up
    public required List<int> CategoryId { get; set; } // Potentially change to a List<int> if multiple categories per game?
    //public Category? Category { get; set; } -> Add these when relational model is set up
    public required string thumbnail { get; set; }
    
    public required string trailer { get; set; }

}
