using System;
using AccessibleGamesWebsite.Server.Data;
using AccessibleGamesWebsite.Server.Entities;

namespace AccessibleGamesWebsite.Server.Endpoints;

public static class UsersEndpoints
{
    public static RouteGroupBuilder MapUsersEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/users").WithParameterValidation();

        // GET /api/users = Get all users
        group.MapGet("/", (AccessibleGamesWebsiteContext dbContext) => dbContext.Users);

        // GET /api/users/1 = Get user by ID
        group.MapGet("/{id}", (int id, AccessibleGamesWebsiteContext dbContext) =>
        {
            User? user = dbContext.Users.Find(id);

            return user is null ? Results.NotFound() : Results.Ok(user);
        });

        // POST /api/users = Add a new user
        group.MapPost("/", (User user, AccessibleGamesWebsiteContext dbContext) =>
        {
            dbContext.Users.Add(user);
            dbContext.SaveChanges();

            return Results.Created($"/api/users/{user.UserId}", user);
        });

        // PUT /api/users/1 = Update a user by ID
        group.MapPut("/{id}", (int id, User updatedUser, AccessibleGamesWebsiteContext dbContext) =>
        {
            User? user = dbContext.Users.Find(id);

            if (user is null)
            {
                return Results.NotFound();
            }

            user.FirstName = updatedUser.FirstName;
            user.LastName = updatedUser.LastName;
            user.Username = updatedUser.Username;
            user.Password = updatedUser.Password;
            user.Email = updatedUser.Email;

            dbContext.SaveChanges();

            return Results.Ok(updatedUser);
        });

        // DELETE /api/users/1 = Delete a user by ID
        group.MapDelete("/{id}", (int id, AccessibleGamesWebsiteContext dbContext) =>
        {
            User? user = dbContext.Users.Find(id);

            if (user is null)
            {
                return Results.NotFound();
            }

            dbContext.Users.Remove(user);
            dbContext.SaveChanges();

            return Results.NoContent();
        });


        return group;
    }
}
