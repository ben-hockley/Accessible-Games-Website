using AccessibleGamesWebsite.Server.Data;
using AccessibleGamesWebsite.Server.Endpoints;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// Configuring SQLlite DbContext
var connstring = builder.Configuration.GetConnectionString("AccessibleGamesWebsite");
builder.Services.AddSqlite<AccessibleGamesWebsiteContext>(connstring);


var app = builder.Build();

// Map API endpoints
app.MapGamesEndpoints();
app.MapReviewsEndpoints();
app.MapUsersEndpoints();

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
