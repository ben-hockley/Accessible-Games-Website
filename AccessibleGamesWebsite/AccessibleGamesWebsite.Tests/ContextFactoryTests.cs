using System;
using System.IO;
using System.Text.Json;
using AccessibleGamesWebsite.Server.Data;
using Microsoft.EntityFrameworkCore;
using Xunit;

namespace AccessibleGamesWebsite.Tests;

public class ContextFactoryTests
{
    [Fact]
    public void CreateDbContext_ReturnsSqliteContext_AndCreatesDatabaseFile()
    {
        // Arrange: create temp directory with appsettings.json pointing to a temp sqlite file
        var tempDir = Path.Combine(Path.GetTempPath(), "ctxfactory_" + Guid.NewGuid().ToString("n"));
        Directory.CreateDirectory(tempDir);
        var dbFile = Path.Combine(tempDir, "testdb.db");
        var settingsPath = Path.Combine(tempDir, "appsettings.json");
        var appsettingsObj = new
        {
            ConnectionStrings = new { AccessibleGamesWebsite = $"Data Source={dbFile}" }
        };
        var appsettings = JsonSerializer.Serialize(appsettingsObj);
        File.WriteAllText(settingsPath, appsettings);

        var originalCwd = Directory.GetCurrentDirectory();
        Directory.SetCurrentDirectory(tempDir);

        try
        {
            // Act
            var factory = new AccessibleGamesWebsiteContextFactory();
            using var context = factory.CreateDbContext(Array.Empty<string>());

            // Assert
            Assert.NotNull(context);
            Assert.NotNull(context.Database.ProviderName);
            Assert.Contains("Sqlite", context.Database.ProviderName, StringComparison.OrdinalIgnoreCase);

            // Ensure DB can be created/connected (will create the sqlite file)
            context.Database.EnsureCreated();
            Assert.True(File.Exists(dbFile));
        }
        finally
        {
            // Cleanup
            Directory.SetCurrentDirectory(originalCwd);
            try { if (File.Exists(settingsPath)) File.Delete(settingsPath); } catch { }
            try { if (File.Exists(dbFile)) File.Delete(dbFile); } catch { }
            try { Directory.Delete(tempDir); } catch { }
        }
    }

    [Fact]
    public void CreateDbContext_WithoutAppSettings_Throws()
    {
        // Arrange: use empty temp directory (no appsettings.json)
        var tempDir = Path.Combine(Path.GetTempPath(), "ctxfactory_" + Guid.NewGuid().ToString("n"));
        Directory.CreateDirectory(tempDir);

        var originalCwd = Directory.GetCurrentDirectory();
        Directory.SetCurrentDirectory(tempDir);

        try
        {
            var factory = new AccessibleGamesWebsiteContextFactory();

            // Act / Assert: creating context without appsettings.json should throw
            Assert.ThrowsAny<Exception>(() => factory.CreateDbContext(Array.Empty<string>()));
        }
        finally
        {
            Directory.SetCurrentDirectory(originalCwd);
            try { Directory.Delete(tempDir); } catch { }
        }
    }
}