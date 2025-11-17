using System;

namespace AccessibleGamesWebsite.Server.Entities;

public class User
{
    public int UserId { get; set; }
    public required string FirstName { get; set; }
    public required string LastName { get; set; }
    public required string Username { get; set; }
    public required string Password { get; set; } // Hash this!
    public required string Email { get; set; }
}
