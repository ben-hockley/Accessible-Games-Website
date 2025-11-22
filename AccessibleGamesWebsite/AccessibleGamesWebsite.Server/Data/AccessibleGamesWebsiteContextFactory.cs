using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace AccessibleGamesWebsite.Server.Data;

// Design-time factory for creating the AccessibleGamesWebsiteContext.
// https://learn.microsoft.com/en-us/ef/core/cli/dbcontext-creation?tabs=dotnet-core-cli
public class AccessibleGamesWebsiteContextFactory : IDesignTimeDbContextFactory<AccessibleGamesWebsiteContext>
{
    // Creates a new instance of AccessibleGamesWebsiteContext with the proper database configuration.
    // EF Core calls this method when running design-time commands like migrations.
    public AccessibleGamesWebsiteContext CreateDbContext(string[] args)
    {
        // Build a configuration object to read appsettings.json
        var configuration = new ConfigurationBuilder()
            .SetBasePath(Directory.GetCurrentDirectory())
            .AddJsonFile("appsettings.json")
            .Build();

        // Read the connection string named "AccessibleGamesWebsite" from configuration
        var connString = configuration.GetConnectionString("AccessibleGamesWebsite");

        // Create a DbContextOptionsBuilder to configure the DbContext then tell EF Core to use SQLite with connString
        var optionsBuilder = new DbContextOptionsBuilder<AccessibleGamesWebsiteContext>();
        optionsBuilder.UseSqlite(connString);

        // Instantiate and return.
        return new AccessibleGamesWebsiteContext(optionsBuilder.Options);
    }
}