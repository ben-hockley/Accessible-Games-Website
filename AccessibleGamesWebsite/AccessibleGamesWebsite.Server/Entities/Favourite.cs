using System;

namespace AccessibleGamesWebsite.Server.Entities;

public class Favourite
{
    public int FavouriteId { get; set; }
    public required int UserId { get; set; }
    public User? User { get; set; }
    public required int GameId { get; set; }
    public Game? Game { get; set; }

}
