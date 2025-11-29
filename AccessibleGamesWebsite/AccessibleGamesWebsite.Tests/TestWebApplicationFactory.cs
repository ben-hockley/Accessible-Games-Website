using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection.Extensions;
using AccessibleGamesWebsite.Server.Data;
using Microsoft.AspNetCore.Identity;
using AccessibleGamesWebsite.Server.Entities;
using Microsoft.AspNetCore.TestHost;
using Microsoft.AspNetCore.Mvc;

namespace AccessibleGamesWebsite.Tests;

public class TestWebApplicationFactory : WebApplicationFactory<Program>
{
    private readonly string _dbName = $"TestDb_{Guid.NewGuid()}";

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {

        // This is just to reduce noise in test output (Pa)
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

            // Add test SQL database
            services.AddDbContext<AccessibleGamesWebsiteContext>(options =>
                options.UseSqlite($"Data Source={_dbName}.db"));

            // Build provider and run migrations
            var sp = services.BuildServiceProvider();
            using var scope = sp.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<AccessibleGamesWebsiteContext>();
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

            // Seed one test game (if none exists)
            if (!db.Games.Any())
            {
                var game = new Game
                {
                    GameName = "Test Game",
                    Description = "Seeded game for integration tests",
                    ReleaseDate = new DateOnly(2020, 1, 1),
                    AccessibilitiesIds = new List<int> { 1 },
                    CategoryId = new List<int> { 1 },
                    thumbnail = "https://example.com/testgame.png"
                };
                db.Games.Add(game);
                db.SaveChanges();
            }

            // Seed one Review for the test game by the test user
            var testGame = db.Games.FirstOrDefault();
            var testUser = userManager.FindByEmailAsync(testEmail).GetAwaiter().GetResult();

            // Null checks (to satisfy compiler)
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


    // Clean up the test database file after tests complete (important for tests isolation)
    protected override void Dispose(bool disposing)
    {
        base.Dispose(disposing);    
        File.Delete($"{_dbName}.db");
    }
}
