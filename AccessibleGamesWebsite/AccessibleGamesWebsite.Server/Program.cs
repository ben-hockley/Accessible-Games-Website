using System.Security.Claims;
using AccessibleGamesWebsite.Server;
using AccessibleGamesWebsite.Server.Data;
using AccessibleGamesWebsite.Server.Endpoints;
using AccessibleGamesWebsite.Server.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using AccessibleGamesWebsite.Server.Database;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Microsoft.AspNetCore.Http;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// Reduce noise in logs
builder.Logging.ClearProviders();
builder.Logging.SetMinimumLevel(LogLevel.Warning);

// Configuring SQLite DBcontext
var connstring = builder.Configuration.GetConnectionString("AccessibleGamesWebsite");
builder.Services.AddSqlite<AccessibleGamesWebsiteContext>(connstring);
builder.Services.AddHttpClient();

builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("AdminOnly", policy => policy.RequireRole("Admin"));
});

builder.Services.AddIdentityApiEndpoints<ApplicationUser>()
    .AddRoles<IdentityRole>()
    .AddEntityFrameworkStores<AccessibleGamesWebsiteContext>();

// Configuring CORS For React SPA
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactDev",
        policy =>
        {
            policy.WithOrigins("https://localhost:60952") // React dev server
                .AllowAnyHeader()
                .AllowAnyMethod()
                .AllowCredentials();
        });
});

var app = builder.Build();

app.UseCors("AllowReactDev");

using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;

    var db = services.GetRequiredService<AccessibleGamesWebsiteContext>();

    // apply migrations and then seed
    db.Database.Migrate();
    await AdminSeeder.SeedAsync(services, app.Configuration);
}

app.UseAuthentication();
app.UseAuthorization();

app.Use(async (context, next) =>
{
    if (context.Request.Path.StartsWithSegments("/admin", StringComparison.OrdinalIgnoreCase))
    {
        var user = context.User;
        if (user?.Identity?.IsAuthenticated != true || !user.IsInRole("Admin"))
        {
            context.Response.StatusCode = StatusCodes.Status401Unauthorized;
            return;
        }
    }

    await next();
});

// Map API endpoints
app.MapGamesEndpoints();
app.MapReviewsEndpoints();
app.MapFavouritesEndpoints();
app.MapFeedbackEndpoints();
app.MapControllers();

// Map Identity API Endpoints.
app.MapIdentityApi<ApplicationUser>();

// Maps Log Out functionality
app.MapPost("/logout", async (SignInManager<ApplicationUser> signInManager) =>
{
    await signInManager.SignOutAsync();
    return Results.Ok();
}).RequireAuthorization();

// Maps to see if user logged in
app.MapGet("/pingAuthentication", async (UserManager<ApplicationUser> userManager, ClaimsPrincipal user) =>
{
    var userId = user.FindFirstValue(ClaimTypes.NameIdentifier);
    if (userId == null)
        return Results.Unauthorized();

    var appUser = await userManager.FindByIdAsync(userId);
    if (appUser == null)
        return Results.Unauthorized();

    return Results.Json(new { Username = appUser.UserName });
}).RequireAuthorization();

app.MigrateDb();
app.Run();
