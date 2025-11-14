using System;
using AccessibleGamesWebsite.Server.Data;
using AccessibleGamesWebsite.Server.Entities;

namespace AccessibleGamesWebsite.Server.Endpoints;

public static class ReviewsEndpoints
{
    public static RouteGroupBuilder MapReviewsEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/reviews").WithParameterValidation();

        // GET /api/reviews = Get all reviews
        group.MapGet("/", (AccessibleGamesWebsiteContext dbContext) => dbContext.Reviews);

        // GET /api/reviews/1 = Get review by ID
        group.MapGet("/{id}", (int id, AccessibleGamesWebsiteContext dbContext) =>
        {
            Review? review = dbContext.Reviews.Find(id);

            return review is null ? Results.NotFound() : Results.Ok(review);
        });

        // POST /api/reviews = Add a new review
        group.MapPost("/", (Review review, AccessibleGamesWebsiteContext dbContext) =>
        {
            dbContext.Reviews.Add(review);
            dbContext.SaveChanges();

            return Results.Created($"/api/reviews/{review.ReviewId}", review);
        });

        // PUT /api/reviews/1 = Update a review by ID
        group.MapPut("/{id}", (int id, Review updatedReview, AccessibleGamesWebsiteContext dbContext) =>
        {
            Review? review = dbContext.Reviews.Find(id);

            if (review is null)
            {
                return Results.NotFound();
            }

            review.ReviewDate = updatedReview.ReviewDate;
            review.Rating = updatedReview.Rating;
            review.Description = updatedReview.Description;
            review.UserId = updatedReview.UserId;
            review.GameId = updatedReview.GameId;

            dbContext.SaveChanges();

            return Results.Ok(updatedReview);
        });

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
