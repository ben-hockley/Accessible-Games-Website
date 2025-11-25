using AccessibleGamesWebsite.Server.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace AccessibleGamesWebsite.Server.Data;

public class AccessibleGamesWebsiteContext : IdentityDbContext<ApplicationUser>
{

    public AccessibleGamesWebsiteContext(DbContextOptions<AccessibleGamesWebsiteContext> options) : base(options)
    {
    }

    public DbSet<Review> Reviews => Set<Review>();
    public DbSet<Favourite> Favourites => Set<Favourite>();
    public DbSet<Game> Games => Set<Game>();
    public DbSet<Accessibility> Accessibilities => Set<Accessibility>();
    public DbSet<Category> Categories => Set<Category>();


    // Seed initial Accessibilities and categories
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Must call the base method to ensure Identity tables are created
        base.OnModelCreating(modelBuilder);

        // one-to-many relationship between ApplicationUser and Review
        modelBuilder.Entity<Review>()
            .HasOne(r => r.User)
            .WithMany(u => u.Reviews)
            .HasForeignKey(r => r.UserId)
            .IsRequired()
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Category>().HasData(
            new Category { CategoryId = 1, CategoryTitle = "Action" },
            new Category { CategoryId = 2, CategoryTitle = "Adventure" },
            new Category { CategoryId = 3, CategoryTitle = "RPG" },
            new Category { CategoryId = 4, CategoryTitle = "Simulation" },
            new Category { CategoryId = 5, CategoryTitle = "Strategy" },
            new Category { CategoryId = 6, CategoryTitle = "Sports" }
        );
        modelBuilder.Entity<Accessibility>().HasData(
            new Accessibility { AccessibilityId = 1, AccessibilityTitle = "Visual", AccessibilityDescription = "Features that assist users with visual impairments, such as screen reader support, high contrast modes, and customizable text sizes." },
            new Accessibility { AccessibilityId = 2, AccessibilityTitle = "Hearing", AccessibilityDescription = "Features that assist users with hearing impairments, such as subtitles, visual cues for audio events, and adjustable sound settings." },
            new Accessibility { AccessibilityId = 3, AccessibilityTitle = "Motor", AccessibilityDescription = "Features that assist users with motor impairments, such as customizable controls, alternative input methods, and adjustable difficulty settings." },
            new Accessibility { AccessibilityId = 4, AccessibilityTitle = "Cognitive", AccessibilityDescription = "Features that assist users with cognitive impairments, such as simplified interfaces, clear instructions, and adjustable game speed." },
            new Accessibility { AccessibilityId = 5, AccessibilityTitle = "Speech", AccessibilityDescription = "Features that assist users with speech impairments, such as text-based communication options and alternative interaction methods." }
        );
    }

}
