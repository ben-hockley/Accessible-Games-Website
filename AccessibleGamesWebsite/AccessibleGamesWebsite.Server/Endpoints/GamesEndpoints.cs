using AccessibleGamesWebsite.Server.Data;
using AccessibleGamesWebsite.Server.Dtos;
using AccessibleGamesWebsite.Server.Entities;
using Microsoft.EntityFrameworkCore;

namespace AccessibleGamesWebsite.Server.Endpoints;

public static class GamesEndpoints
{
    public static RouteGroupBuilder MapGamesEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/games").WithParameterValidation();

        // GET /api/games = Get all games including full accessibility details
        group.MapGet("/", async (AccessibleGamesWebsiteContext dbContext) =>
        {
            var games = await dbContext.Games.ToListAsync();

            var result = await Task.WhenAll(games.Select(async game =>
            {
                var accessibilities = await dbContext.Accessibilities
                    .Where(a => game.AccessibilitiesIds.Contains(a.AccessibilityId))
                    .Select(a => new AccessibilityDto
                    {
                        AccessibilityId = a.AccessibilityId,
                        AccessibilityTitle = a.AccessibilityTitle,
                        AccessibilityDescription = a.AccessibilityDescription
                    }).ToListAsync();

                return new GameWithAccessibilitiesDto
                {
                    GameId = game.GameId,
                    GameName = game.GameName,
                    Description = game.Description,
                    Thumbnail = game.thumbnail,
                    Trailer = game.trailer, // <-- added trailer
                    ReleaseDate = game.ReleaseDate,
                    AccessibilitiesIds = game.AccessibilitiesIds,
                    Accessibilities = accessibilities,
                    CategoryId = game.CategoryId
                };
            }));

            return Results.Ok(result);
        });

        // GET /api/games/{id} = Get single game with full accessibilities
        group.MapGet("/{id}", async (int id, AccessibleGamesWebsiteContext dbContext) =>
        {
            var game = await dbContext.Games.FindAsync(id);
            if (game is null) return Results.NotFound();

            var accessibilities = await dbContext.Accessibilities
                .Where(a => game.AccessibilitiesIds.Contains(a.AccessibilityId))
                .Select(a => new AccessibilityDto
                {
                    AccessibilityId = a.AccessibilityId,
                    AccessibilityTitle = a.AccessibilityTitle,
                    AccessibilityDescription = a.AccessibilityDescription
                }).ToListAsync();

            var gameDto = new GameWithAccessibilitiesDto
            {
                GameId = game.GameId,
                GameName = game.GameName,
                Description = game.Description,
                Thumbnail = game.thumbnail,
                Trailer = game.trailer, // <-- added trailer
                ReleaseDate = game.ReleaseDate,
                AccessibilitiesIds = game.AccessibilitiesIds,
                Accessibilities = accessibilities,
                CategoryId = game.CategoryId
            };

            return Results.Ok(gameDto);
        });

        // POST /api/games
        group.MapPost("/", async (Game game, AccessibleGamesWebsiteContext dbContext) =>
        {
            dbContext.Games.Add(game);
            await dbContext.SaveChangesAsync();

            return Results.Created($"/api/games/{game.GameId}", game);
        });

        // PUT /api/games/{id}
        group.MapPut("/{id}", async (int id, Game updatedGame, AccessibleGamesWebsiteContext dbContext) =>
        {
            var game = await dbContext.Games.FindAsync(id);
            if (game is null) return Results.NotFound();

            game.GameName = updatedGame.GameName;
            game.Description = updatedGame.Description;
            game.ReleaseDate = updatedGame.ReleaseDate;
            game.AccessibilitiesIds = updatedGame.AccessibilitiesIds;
            game.CategoryId = updatedGame.CategoryId;
            game.trailer = updatedGame.trailer; // <-- updated trailer

            await dbContext.SaveChangesAsync();
            return Results.Ok(updatedGame);
        });

        // DELETE /api/games/{id}
        group.MapDelete("/{id}", async (int id, AccessibleGamesWebsiteContext dbContext) =>
        {
            var game = await dbContext.Games.FindAsync(id);
            if (game is null) return Results.NotFound();

            dbContext.Games.Remove(game);
            await dbContext.SaveChangesAsync();
            return Results.Ok();
        });

        return group;
    }
}
