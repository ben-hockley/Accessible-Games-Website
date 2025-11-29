using System.Security.Claims;
using AccessibleGamesWebsite.Server.Data;
using AccessibleGamesWebsite.Server.Dtos;
using AccessibleGamesWebsite.Server.Entities;
using Microsoft.EntityFrameworkCore;

using Microsoft.AspNetCore.Authorization;

namespace AccessibleGamesWebsite.Server.Endpoints;

public static class FeedbackEndpoints
{
    public static RouteGroupBuilder MapFeedbackEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/feedback").WithParameterValidation();

        // GET /api/feedback = Get all feedback entries
        group.MapGet("/", async (AccessibleGamesWebsiteContext dbContext) =>
        {
            var feedbacks = await dbContext.Feedbacks.ToListAsync();
            return Results.Ok(feedbacks.Select(f => new
            {
                f.FeedbackId,
                f.Name,
                f.Subject,
                f.Message,
                f.FeedbackDate,
                f.UserId
            }));
        });

        // GET /api/feedback/{id}
        group.MapGet("/{id}", async (int id, AccessibleGamesWebsiteContext dbContext) =>
        {
            var feedback = await dbContext.Feedbacks.FindAsync(id);
            if (feedback is null) return Results.NotFound();
            return Results.Ok(feedback);
        });

        // POST /api/feedback
        group.MapPost("/", [Authorize] async (CreateFeedbackDto dto, AccessibleGamesWebsiteContext dbContext, ClaimsPrincipal user) =>
        {
            var userId = user.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null) return Results.Unauthorized();

            if (string.IsNullOrWhiteSpace(dto.Name) || string.IsNullOrWhiteSpace(dto.Subject) || string.IsNullOrWhiteSpace(dto.Message))
                return Results.BadRequest(new { message = "Name, subject and message are required." });

            var feedback = new Feedback
            {
                Name = dto.Name,
                Subject = dto.Subject,
                Message = dto.Message,
                FeedbackDate = DateOnly.FromDateTime(DateTime.UtcNow),
                UserId = userId
            };

            dbContext.Feedbacks.Add(feedback);
            await dbContext.SaveChangesAsync();

            return Results.Created($"/api/feedback/{feedback.FeedbackId}", feedback);
        });

        // PUT /api/feedback/{id}
        group.MapPut("/{id}", async (int id, Feedback updatedFeedback, AccessibleGamesWebsiteContext dbContext) =>
        {
            var feedback = await dbContext.Feedbacks.FindAsync(id);
            if (feedback is null) return Results.NotFound();

            feedback.Name = updatedFeedback.Name;
            feedback.Subject = updatedFeedback.Subject;
            feedback.Message = updatedFeedback.Message;
            feedback.FeedbackDate = updatedFeedback.FeedbackDate;
            feedback.UserId = updatedFeedback.UserId;

            await dbContext.SaveChangesAsync();
            return Results.Ok(updatedFeedback);
        });

        // DELETE /api/feedback/{id}
        group.MapDelete("/{id}", async (int id, AccessibleGamesWebsiteContext dbContext) =>
        {
            var feedback = await dbContext.Feedbacks.FindAsync(id);
            if (feedback is null) return Results.NotFound();

            dbContext.Feedbacks.Remove(feedback);
            await dbContext.SaveChangesAsync();
            return Results.Ok();
        });

        // Also expose plural route group for compatibility with existing clients/tests
        var groupPlural = app.MapGroup("/api/feedbacks").WithParameterValidation();

        // Mirror GET all
        groupPlural.MapGet("/", async (AccessibleGamesWebsiteContext dbContext) =>
        {
            var feedbacks = await dbContext.Feedbacks.ToListAsync();
            return Results.Ok(feedbacks.Select(f => new
            {
                f.FeedbackId,
                f.Name,
                f.Subject,
                f.Message,
                f.FeedbackDate,
                f.UserId
            }));
        });

        // Mirror GET by id
        groupPlural.MapGet("/{id}", async (int id, AccessibleGamesWebsiteContext dbContext) =>
        {
            var feedback = await dbContext.Feedbacks.FindAsync(id);
            if (feedback is null) return Results.NotFound();
            return Results.Ok(feedback);
        });

        // Mirror POST (create) for compatibility with existing clients
        // Allow anonymous POSTs: prefer authenticated user id, otherwise accept client-provided UserId.
        groupPlural.MapPost("/", async (CreateFeedbackDto dto, AccessibleGamesWebsiteContext dbContext, ClaimsPrincipal user) =>
        {
            if (string.IsNullOrWhiteSpace(dto.Name) || string.IsNullOrWhiteSpace(dto.Subject) || string.IsNullOrWhiteSpace(dto.Message))
                return Results.BadRequest(new { message = "Name, subject and message are required." });

            // Determine user id: authenticated user preferred, fallback to DTO userId if present
            var authUserId = user?.FindFirstValue(ClaimTypes.NameIdentifier);
            var finalUserId = !string.IsNullOrWhiteSpace(authUserId) ? authUserId : (dto.UserId ?? string.Empty);

            // Parse provided date if present, otherwise use UTC now
            DateOnly date;
            if (!string.IsNullOrWhiteSpace(dto.FeedbackDate) && DateOnly.TryParse(dto.FeedbackDate, out var parsed))
            {
                date = parsed;
            }
            else
            {
                date = DateOnly.FromDateTime(DateTime.UtcNow);
            }

            var feedback = new Feedback
            {
                Name = dto.Name,
                Subject = dto.Subject,
                Message = dto.Message,
                FeedbackDate = date,
                UserId = finalUserId
            };

            dbContext.Feedbacks.Add(feedback);
            await dbContext.SaveChangesAsync();

            return Results.Created($"/api/feedbacks/{feedback.FeedbackId}", feedback);
        });

        // Mirror PUT and DELETE if needed
        groupPlural.MapPut("/{id}", async (int id, Feedback updatedFeedback, AccessibleGamesWebsiteContext dbContext) =>
        {
            var feedback = await dbContext.Feedbacks.FindAsync(id);
            if (feedback is null) return Results.NotFound();

            feedback.Name = updatedFeedback.Name;
            feedback.Subject = updatedFeedback.Subject;
            feedback.Message = updatedFeedback.Message;
            feedback.FeedbackDate = updatedFeedback.FeedbackDate;
            feedback.UserId = updatedFeedback.UserId;

            await dbContext.SaveChangesAsync();
            return Results.Ok(updatedFeedback);
        });

        groupPlural.MapDelete("/{id}", async (int id, AccessibleGamesWebsiteContext dbContext) =>
        {
            var feedback = await dbContext.Feedbacks.FindAsync(id);
            if (feedback is null) return Results.NotFound();

            dbContext.Feedbacks.Remove(feedback);
            await dbContext.SaveChangesAsync();
            return Results.Ok();
        });

        return group;
    }
}
