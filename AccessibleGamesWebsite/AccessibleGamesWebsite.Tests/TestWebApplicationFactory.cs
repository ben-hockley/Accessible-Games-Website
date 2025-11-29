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

        builder.ConfigureServices(services =>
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
        });

    }

    protected override void Dispose(bool disposing)
    {
        base.Dispose(disposing);    
        File.Delete($"{_dbName}.db");
    }
}
