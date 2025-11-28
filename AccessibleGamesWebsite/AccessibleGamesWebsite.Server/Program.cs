using System.Security.Claims;
using AccessibleGamesWebsite.Server;
using AccessibleGamesWebsite.Server.Data;
using AccessibleGamesWebsite.Server.Endpoints;
using AccessibleGamesWebsite.Server.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// Configuring SQLite DBcontext
var connstring = builder.Configuration.GetConnectionString("AccessibleGamesWebsite");
builder.Services.AddSqlite<AccessibleGamesWebsiteContext>(connstring);
builder.Services.AddHttpClient();

builder.Services.AddAuthorization();

// Configure Identity for user authentication, without roles.
builder.Services.AddIdentityApiEndpoints<ApplicationUser>()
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

// Enable CORS BEFORE authentication/authorization and before mapping endpoints
app.UseCors("AllowReactDev");

app.UseAuthentication();
app.UseAuthorization();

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
