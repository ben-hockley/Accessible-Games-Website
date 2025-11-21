using AccessibleGamesWebsite.Server.Data;
using AccessibleGamesWebsite.Server.Endpoints;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// Configuring CORS For React SPA
// This allows the SPA to call endpoints.
builder.Services.AddCors(options =>
    {
        options.AddDefaultPolicy(policy =>
        {
            policy.WithOrigins("https://localhost:60952")
                .AllowAnyHeader()
                .AllowAnyMethod();
        });
    }
 
);

// Configuring SQLlite DbContext
var connstring = builder.Configuration.GetConnectionString("AccessibleGamesWebsite");
builder.Services.AddSqlite<AccessibleGamesWebsiteContext>(connstring);
builder.Services.AddHttpClient();
builder.Services.AddControllers();


var app = builder.Build();

// Map API endpoints
app.MapGamesEndpoints();
app.MapReviewsEndpoints();
app.MapUsersEndpoints();
app.MapControllers();
app.UseCors();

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
