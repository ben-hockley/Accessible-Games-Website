using AccessibleGamesWebsite.Server.Entities;
using Microsoft.EntityFrameworkCore;

namespace AccessibleGamesWebsite.Server.Data;

public class AccessibleGamesWebsiteContext(DbContextOptions<AccessibleGamesWebsiteContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();

    public DbSet<Review> Reviews => Set<Review>();
    public DbSet<Favourite> Favourites => Set<Favourite>();
    public DbSet<Game> Games => Set<Game>();
    public DbSet<Accessibility> Accessibilities => Set<Accessibility>();
    public DbSet<Category> Categories => Set<Category>();

}
