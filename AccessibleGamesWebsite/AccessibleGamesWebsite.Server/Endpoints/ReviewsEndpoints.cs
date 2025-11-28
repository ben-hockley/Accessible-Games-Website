using System;
using AccessibleGamesWebsite.Server.Data;
using AccessibleGamesWebsite.Server.Entities;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;

namespace AccessibleGamesWebsite.Server.Endpoints;

public static class ReviewsEndpoints
{
    public static RouteGroupBuilder MapReviewsEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/reviews").WithParameterValidation();

        // GET /api/reviews = Get all reviews
        group.MapGet("/", (AccessibleGamesWebsiteContext dbContext) => 
            dbContext.Reviews
                .Include(r => r.User)
                .Select(r => new
                {
                    r.ReviewId,
                    r.ReviewDate,
                    r.Rating,
                    r.Description,
                    r.GameId,
                    Username = r.User != null ? r.User.UserName : "Unknown"
                })
                .ToList()
            );

        // GET /api/reviews/game/{gameId} = Get review by game ID
        group.MapGet("/game/{gameId}", (int gameId, AccessibleGamesWebsiteContext dbContext) =>
        {
            var review = dbContext.Reviews
                .Include(r => r.User)
                .Where(r => r.GameId == gameId)
                .Select(r => new
                {
                    r.ReviewId,
                    r.ReviewDate,
                    r.Rating,
                    r.Description,
                    r.GameId,
                    r.UserId,
                    Username = r.User != null ? r.User.UserName : "Unknown"
                })
                .ToList();

            return review.Count == 0 ? Results.NotFound() : Results.Ok(review);
        });

        // GET /api/reviews/user/ = Get reviews by current logged in user. 
        group.MapGet("/user/", (AccessibleGamesWebsiteContext dbContext, ClaimsPrincipal user) =>
        {
            var userId = user.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null)
                return Results.Unauthorized();

            var reviews = dbContext.Reviews
                .Include(r => r.User)
                .GroupJoin(dbContext.Games,
                    r => r.GameId,
                    g => g.GameId,
                    (r, g) => new { r, g })
                .SelectMany(x => x.g.DefaultIfEmpty(), (x, g) => new { Review = x.r, Game = g })
                .Where(x => x.Review.UserId == userId)
                .Select(x => new
                {
                    x.Review.ReviewId,
                    x.Review.ReviewDate,
                    x.Review.Rating,
                    x.Review.Description,
                    x.Review.GameId,
                    GameName = x.Game != null ? x.Game.GameName : "Unknown",
                    thumbnail = x.Game != null ? x.Game.thumbnail : null,
                    x.Review.UserId,
                    Username = x.Review.User != null ? x.Review.User.UserName : "Unknown"
                })
                .ToList();

            return reviews.Count == 0 ? Results.NotFound() : Results.Ok(reviews);
        }).RequireAuthorization();


        // POST /api/reviews = Add a new review (Requires Authorization and sets UserId from token)
        group.MapPost("/", (Review review, AccessibleGamesWebsiteContext dbContext, ClaimsPrincipal user) =>
        {

            var userId = user.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null)
                return Results.Unauthorized();

                // Check if the user has already submitted a review for this game:
            bool existingReview = dbContext.Reviews.Any(r => r.GameId == review.GameId && r.UserId == userId);
            if (existingReview)
                return Results.BadRequest(new { message = "You have already submitted a review for this game." });
            

            review.UserId = userId;
            dbContext.Reviews.Add(review);
            dbContext.SaveChanges();

            return Results.Created($"/api/reviews/{review.ReviewId}", review);
        }).RequireAuthorization();

        // PUT /api/reviews/1 = Update a review by ID
        group.MapPut("/{id}", (int id, Review updatedReview, AccessibleGamesWebsiteContext dbContext, ClaimsPrincipal user) =>
        {
            // Find existing review
            var review = dbContext.Reviews.Find(id);
            if (review is null)
            {
                return Results.NotFound();
            }
            // Ensure the user is the owner of the review
            var userId = user.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null || review.UserId != userId)
                return Results.Unauthorized();

            // Update review properties
            review.ReviewDate = updatedReview.ReviewDate;
            review.Rating = updatedReview.Rating;
            review.Description = updatedReview.Description;
            review.GameId = updatedReview.GameId;

            dbContext.SaveChanges();
            return Results.Ok(updatedReview);
        }).RequireAuthorization();

        // DELETE /api/reviews/1 = Delete a review by ID
        group.MapDelete("/{id}", (int id, AccessibleGamesWebsiteContext dbContext) =>
        {
            Review? review = dbContext.Reviews.Find(id);

            if (review is null)
            {
                return Results.NotFound();
            }

            dbContext.Reviews.Remove(review);
            dbContext.SaveChanges();

            return Results.NoContent();
        });


        return group;
    }
    
}
