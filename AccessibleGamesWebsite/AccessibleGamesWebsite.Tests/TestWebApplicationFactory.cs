using System;
using System.IO;
using System.Linq;
using System.Threading;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using AccessibleGamesWebsite.Server.Data;
using Microsoft.AspNetCore.Identity;
using AccessibleGamesWebsite.Server.Entities;
using Microsoft.AspNetCore.TestHost;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;

namespace AccessibleGamesWebsite.Tests;

public class TestWebApplicationFactory : WebApplicationFactory<Program>
{
    private readonly string _dbName = $"TestDb_{Guid.NewGuid()}";

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        // Reduce noise in test output
        builder.ConfigureLogging(logging =>
        {
            logging.ClearProviders();
            logging.SetMinimumLevel(LogLevel.Warning);
        });

        _ = builder.ConfigureServices(services =>
        {
            // Remove real DB context
            var descriptor = services.SingleOrDefault(
                d => d.ServiceType == typeof(DbContextOptions<AccessibleGamesWebsiteContext>));

            if (descriptor != null)
                services.Remove(descriptor);

            // Add test SQLite database
            services.AddDbContext<AccessibleGamesWebsiteContext>(options =>
                options.UseSqlite($"Data Source={_dbName}.db"));

            // Build provider and run migrations
            var sp = services.BuildServiceProvider();
            using var scope = sp.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<AccessibleGamesWebsiteContext>();
            db.Database.EnsureDeleted();
            db.Database.Migrate();

            // ----- SEED TEST DATA -----

            // Seed one test user
            var userManager = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();
            var testEmail = "testuser@local.test";
            var testPassword = "Password123!";
            var existingUser = userManager.FindByEmailAsync(testEmail).GetAwaiter().GetResult();
            if (existingUser == null)
            {
                var user = new ApplicationUser
                {
                    UserName = testEmail,
                    Email = testEmail,
                    EmailConfirmed = true
                };
                var createResult = userManager.CreateAsync(user, testPassword).GetAwaiter().GetResult();
                if (!createResult.Succeeded)
                {
                    var errors = string.Join("; ", createResult.Errors.Select(e => e.Description));
                    throw new Exception($"Failed to create seed test user: {errors}");
                }
            }

            // Seed One Accessibility
            if (!db.Accessibilities.Any())
            {
                db.Accessibilities.Add(new Accessibility
                {
                    AccessibilityId = 1,
                    AccessibilityTitle = "Test Accessibility",
                    AccessibilityDescription = "Description"
                });
                db.SaveChanges();
            }

            // Seed one Category
            if (!db.Categories.Any())
            {
                db.Categories.Add(new Category
                {
                    CategoryId = 1,
                    CategoryTitle = "Test Category"
                });
                db.SaveChanges();
            }

            // Seed 3 test games (if none exists)
            if (!db.Games.Any())
            {
                var game = new Game
                {
                    GameName = "Test Game",
                    Description = "Seeded game for integration tests",
                    ReleaseDate = new DateOnly(2020, 1, 1),
                    AccessibilitiesIds = new List<int> { 1 },
                    CategoryId = new List<int> { 1 },
                    thumbnail = "https://example.com/testgame.png",
                    trailer = "https://www.youtube.com/watch?v=1rPxiXXxftE"
                };
                var game2 = new Game
                {
                    GameName = "Test Game 2",
                    Description = "Second seeded game for integration tests",
                    ReleaseDate = new DateOnly(2021, 2, 2),
                    AccessibilitiesIds = new List<int> { 1 },
                    CategoryId = new List<int> { 1 },
                    thumbnail = "https://example.com/testgame2.png",
                    trailer = "https://www.youtube.com/watch?v=2rPxiXXxftE"
                };
                var game3 = new Game
                {
                    GameName = "Test Game 3",
                    Description = "Third seeded game for integration tests",
                    ReleaseDate = new DateOnly(2022, 3, 3),
                    AccessibilitiesIds = new List<int> { 1 },
                    CategoryId = new List<int> { 1 },
                    thumbnail = "https://example.com/testgame3.png",
                    trailer = "https://www.youtube.com/watch?v=3rPxiXXxftE"
                };
                db.Games.Add(game);
                db.Games.Add(game2);
                db.Games.Add(game3);
                db.SaveChanges();
            }

            // Seed one Review for the test game by the test user
            var testGame = db.Games.FirstOrDefault();
            var testUser = userManager.FindByEmailAsync(testEmail).GetAwaiter().GetResult();

            if (testGame == null)
                throw new Exception("Failed to seed test data: no test game found.");
            if (testUser == null)
                throw new Exception($"Failed to seed test data: test user '{testEmail}' not found.");

            if (!db.Reviews.Any(r => r.GameId == testGame.GameId && r.UserId == testUser.Id))
            {
                var review = new Review
                {
                    GameId = testGame.GameId,
                    UserId = testUser.Id,
                    Rating = 4,
                    Description = "Great game for testing!",
                    ReviewDate = DateOnly.FromDateTime(DateTime.UtcNow)
                };
                db.Reviews.Add(review);
                db.SaveChanges();
            }
        });
    }

    // Clean up the test database file after tests complete.
    // Retry delete and force finalizers to avoid file-in-use errors.
    protected override void Dispose(bool disposing)
    {
        base.Dispose(disposing);

        // Full path to the DB file in the test output directory
        var dbFile = Path.Combine(AppContext.BaseDirectory, $"{_dbName}.db");

        const int maxAttempts = 10;
        for (int attempt = 0; attempt < maxAttempts; attempt++)
        {
            try
            {
                if (File.Exists(dbFile))
                    File.Delete(dbFile);
                break;
            }
            catch (IOException)
            {
                // Allow finalizers/GC to run and wait briefly before retrying
                GC.Collect();
                GC.WaitForPendingFinalizers();
                Thread.Sleep(200);
            }
            catch (UnauthorizedAccessException)
            {
                GC.Collect();
                GC.WaitForPendingFinalizers();
                Thread.Sleep(200);
            }
        }
    }
}
