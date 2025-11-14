using System;
using AccessibleGamesWebsite.Server.Data;
using AccessibleGamesWebsite.Server.Entities;
using Microsoft.EntityFrameworkCore;

namespace AccessibleGamesWebsite.Server.Endpoints;

public static class GamesEndpoints
{
    public static RouteGroupBuilder MapGamesEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/games").WithParameterValidation();

        // GET /api/games = Get all games
        group.MapGet("/", (AccessibleGamesWebsiteContext dbContext) => dbContext.Games);

        // GET /api/games/1 = Get game by ID
        group.MapGet("/{id}", (int id, AccessibleGamesWebsiteContext dbContext) =>
        {
            Game? game = dbContext.Games.Find(id);

            return game is null ? Results.NotFound() : Results.Ok(game);
        });

        // POST /api/games = Add a new game
        group.MapPost("/", (Game game, AccessibleGamesWebsiteContext dbContext) =>
        {
            dbContext.Games.Add(game);
            dbContext.SaveChanges();

            return Results.Created($"/api/games/{game.GameId}", game);
        });

        // PUT /api/games/1 = Update a game by ID
        group.MapPut("/{id}", (int id, Game updatedGame, AccessibleGamesWebsiteContext dbContext) =>
        {
            Game? game = dbContext.Games.Find(id);

            if (game is null)
            {
                return Results.NotFound();
            }

            game.GameName = updatedGame.GameName;
            game.Description = updatedGame.Description;
            game.ReleaseDate = updatedGame.ReleaseDate;
            game.AccessibilitiesIds = updatedGame.AccessibilitiesIds;
            game.CategoryId = updatedGame.CategoryId;

            dbContext.SaveChanges();

            return Results.Ok(updatedGame);
        });

        // DELETE /api/games/1 = Delete a game by ID
        group.MapDelete("/{id}", (int id, AccessibleGamesWebsiteContext dbContext) =>
        {
            Game? game = dbContext.Games.Find(id);

            if (game is null)
            {
                return Results.NotFound();
            }

            dbContext.Games.Remove(game);
            dbContext.SaveChanges();

            return Results.Ok();
        });

        return group;
    }

}
