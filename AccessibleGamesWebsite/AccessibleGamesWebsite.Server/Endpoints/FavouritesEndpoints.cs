using System.Security.Claims;
using AccessibleGamesWebsite.Server.Data;
using AccessibleGamesWebsite.Server.Dtos;
using AccessibleGamesWebsite.Server.Entities;
using Microsoft.EntityFrameworkCore;

namespace AccessibleGamesWebsite.Server.Endpoints;

public static class FavouritesEndpoints
{
    public static RouteGroupBuilder MapFavouritesEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/favourites")
            .RequireAuthorization(); // <- only logged-in users

        group.MapGet("/", async (AccessibleGamesWebsiteContext dbContext, HttpContext httpContext) =>
        {
            var userId = httpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (string.IsNullOrEmpty(userId))
                return Results.Unauthorized();

            var favourites = await dbContext.Favourites
                .Where(f => f.UserId == userId)
                .Include(f => f.Game)  // <-- THIS IS THE FIX
                .ToListAsync();

            return Results.Ok(favourites);
        });
        
        group.MapPost("/", async (AccessibleGamesWebsiteContext dbContext, HttpContext httpContext, CreateFavouriteDto dto) =>
        {
            var userId = httpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId))
                return Results.Unauthorized();

            var favourite = new Favourite
            {
                GameId = dto.GameId,
                UserId = userId
            };

            dbContext.Favourites.Add(favourite);
            await dbContext.SaveChangesAsync();

            return Results.Created($"/api/favourites/{favourite.FavouriteId}", favourite);
        });
        
        group.MapDelete("/{gameId:int}", async (int gameId, AccessibleGamesWebsiteContext dbContext, HttpContext httpContext) =>
        {
            var userId = httpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId))
                return Results.Unauthorized();

            var favourite = await dbContext.Favourites
                .FirstOrDefaultAsync(f => f.UserId == userId && f.GameId == gameId);

            if (favourite == null)
                return Results.NotFound();

            dbContext.Favourites.Remove(favourite);
            await dbContext.SaveChangesAsync();

            return Results.NoContent();
        });
        
        return group;

    }
    
}