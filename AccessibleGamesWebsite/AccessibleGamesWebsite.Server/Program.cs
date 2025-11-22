using AccessibleGamesWebsite.Server.Data;
using AccessibleGamesWebsite.Server.Endpoints;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// Configuring SQLlite DbContext
var connstring = builder.Configuration.GetConnectionString("AccessibleGamesWebsite");
builder.Services.AddSqlite<AccessibleGamesWebsiteContext>(connstring);

// Configure Identity for user authentication, without roles.
builder.Services.AddIdentityApiEndpoints<IdentityUser>()
    .AddEntityFrameworkStores<AccessibleGamesWebsiteContext>();

// Configuring CORS For React SPA 
// This allows the SPA to call endpoints. 
// https://learn.microsoft.com/en-us/aspnet/core/security/cors?view=aspnetcore-10.0
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("https://localhost:60952")
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
}

);

var app = builder.Build();

app.UseCors();

// Identify Users
app.UseAuthentication();
// Enabel authorization attributes
app.UseAuthorization();

// Map API endpoints
app.MapGamesEndpoints();
app.MapReviewsEndpoints();

// Map Identity API Endpoints.
app.MapIdentityApi<IdentityUser>();

// Maps Log Out functionality
app.MapPost("/logout", async (SignInManager<IdentityUser> signInManager) =>
{
    await signInManager.SignOutAsync();
    return Results.Ok();
});

// Maps to see if user logged in
app.MapGet("/me", (HttpContext ctx) =>
{
    if (ctx.User.Identity?.IsAuthenticated == true)
    {
        return Results.Ok(new
        {
            username = ctx.User.Identity
        });
    }

    return Results.Unauthorized();
});

app.MigrateDb();
app.Run();








// Add services to the container.
/* Default configuration : Revisit later.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

app.UseDefaultFiles();
app.MapStaticAssets();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.MapFallbackToFile("/index.html");

app.Run();
*/
