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
    public DbSet<Feedback> Feedbacks => Set<Feedback>();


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
            new Category { CategoryId = 6, CategoryTitle = "Sports" },
            new Category { CategoryId = 7, CategoryTitle = "Exploration" },
            new Category { CategoryId = 8, CategoryTitle = "Memory" },
            new Category { CategoryId = 9, CategoryTitle = "Music" },
            new Category { CategoryId = 10, CategoryTitle = "Puzzle"},
            new Category { CategoryId = 11, CategoryTitle = "Racing" },
            new Category { CategoryId = 12, CategoryTitle = "Rhythm" },
            new Category { CategoryId = 13, CategoryTitle = "Story" },
            new Category { CategoryId = 14, CategoryTitle = "Turn-Based" },
            new Category { CategoryId = 15, CategoryTitle = "Word" }
        );
        modelBuilder.Entity<Accessibility>().HasData(
            new Accessibility { AccessibilityId = 1, AccessibilityTitle = "Visual", AccessibilityDescription = "Features that assist users with visual impairments, such as screen reader support, high contrast modes, and customizable text sizes." },
            new Accessibility { AccessibilityId = 2, AccessibilityTitle = "Hearing", AccessibilityDescription = "Features that assist users with hearing impairments, such as subtitles, visual cues for audio events, and adjustable sound settings." },
            new Accessibility { AccessibilityId = 3, AccessibilityTitle = "Motor", AccessibilityDescription = "Features that assist users with motor impairments, such as customizable controls, alternative input methods, and adjustable difficulty settings." },
            new Accessibility { AccessibilityId = 4, AccessibilityTitle = "Cognitive", AccessibilityDescription = "Features that assist users with cognitive impairments, such as simplified interfaces, clear instructions, and adjustable game speed." },
            new Accessibility { AccessibilityId = 5, AccessibilityTitle = "Speech", AccessibilityDescription = "Features that assist users with speech impairments, such as text-based communication options and alternative interaction methods." }
        );
        modelBuilder.Entity<Game>().HasData(
            new Game { GameId = 1, GameName = "Minecraft", Description = "A sandbox game that allows players to build and explore virtual worlds made of blocks.", ReleaseDate = new DateOnly(2011, 11, 18), AccessibilitiesIds = [1], CategoryId = [1], thumbnail = "https://upload.wikimedia.org/wikipedia/en/b/b6/Minecraft_2024_cover_art.png", trailer = "https://www.youtube.com/watch?v=MmB9b5njVbA" },
            new Game { GameId = 2, GameName = "The Legend of Zelda: Breath of the Wild", Description = "An open-world adventure game where players explore the kingdom of Hyrule and complete quests to save Princess Zelda.", ReleaseDate = new DateOnly(2017, 3, 3), AccessibilitiesIds = [2], CategoryId = [2], thumbnail = "https://upload.wikimedia.org/wikipedia/en/c/c6/The_Legend_of_Zelda_Breath_of_the_Wild.jpg", trailer = "https://www.youtube.com/watch?v=1rPxiXXxftE" },
            new Game { GameId = 3, GameName = "Stardew Valley", Description = "A farming simulation game where players can grow crops, raise animals, and build relationships with the townspeople.", ReleaseDate = new DateOnly(2016, 2, 26), AccessibilitiesIds = [3], CategoryId = [4], thumbnail = "https://upload.wikimedia.org/wikipedia/en/f/fd/Logo_of_Stardew_Valley.png", trailer = "https://www.youtube.com/watch?v=ot7uXNQskhs" },
            new Game { GameId = 4, GameName = "Celeste", Description = "A platformer game that follows a young woman named Madeline as she climbs a mountain while dealing with her inner struggles.", ReleaseDate = new DateOnly(2018, 1, 25), AccessibilitiesIds = [4], CategoryId = [1], thumbnail = "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/header.jpg?t=1714089525", trailer = "https://www.youtube.com/watch?v=iofYDsA2yqg" },
            new Game { GameId = 5, GameName = "Overwatch", Description = "A team-based multiplayer first-person shooter where players choose from a roster of heroes with unique abilities to complete objectives.", ReleaseDate = new DateOnly(2016, 5, 24), AccessibilitiesIds = [5], CategoryId = [1], thumbnail = "https://upload.wikimedia.org/wikipedia/en/5/51/Overwatch_cover_art.jpg", trailer = "https://www.youtube.com/watch?v=FqnKB22pOC0" },
            new Game { GameId = 6, GameName = "Animal Crossing: New Horizons", Description = "A life simulation game where players can create and customize their own island paradise, interact with anthropomorphic animal villagers, and participate in various activities.", ReleaseDate = new DateOnly(2020, 3, 20), AccessibilitiesIds = [1], CategoryId = [4], thumbnail = "https://animalcrossingworld.com/wp-content/uploads/2020/02/animal-crossing-new-horizons-key-artwork-january-2020-9000wide-790x444.jpg", trailer = "https://www.youtube.com/watch?v=_3YNL0OWio0" },
            new Game { GameId = 7, GameName = "Hades", Description = "A rogue-like dungeon crawler where players control Zagreus, the son of Hades, as he attempts to escape the Underworld.", ReleaseDate = new DateOnly(2020, 9, 17), AccessibilitiesIds = [2], CategoryId = [3], thumbnail = "https://www.rpgfan.com/wp-content/uploads/2020/08/Hades-Cover-Art.jpg", trailer = "https://www.youtube.com/watch?v=91t0ha9x0AE" },
            new Game { GameId = 8, GameName = "The Sims 4", Description = "A life simulation game where players create and control virtual people, build homes, and guide them through various life experiences.", ReleaseDate = new DateOnly(2014, 9, 2), AccessibilitiesIds = [3], CategoryId = [4], thumbnail = "https://i.etsystatic.com/40271594/r/il/2ba170/6143825903/il_1588xN.6143825903_dkzv.jpg", trailer = "https://www.youtube.com/watch?v=GJENRAB4ykA" },
            new Game { GameId = 9, GameName = "Fortnite", Description = "A battle royale game where players compete to be the last person or team standing on an ever-shrinking map.", ReleaseDate = new DateOnly(2017, 7, 21), AccessibilitiesIds = [4], CategoryId = [1], thumbnail = "https://upload.wikimedia.org/wikipedia/en/a/ae/Fortnite_Save_The_World.jpg", trailer = "https://www.youtube.com/watch?v=2gUtfBmw86Y" },
            new Game { GameId = 10, GameName = "Civilization VI", Description = "A turn-based strategy game where players build and expand their own civilization from ancient times to the modern era.", ReleaseDate = new DateOnly(2016, 10, 21), AccessibilitiesIds = [5], CategoryId = [5], thumbnail = "https://upload.wikimedia.org/wikipedia/en/3/3b/Civilization_VI_cover_art.jpg", trailer = "https://www.youtube.com/watch?v=5KdE0p2joJw"},
            new Game { GameId = 11, GameName = "FIFA 23", Description = "A football simulation game that features realistic gameplay, licensed teams and players, and various game modes including career mode and ultimate team.", ReleaseDate = new DateOnly(2022, 9, 27), AccessibilitiesIds = [1], CategoryId = [6], thumbnail = "https://fifauteam.com/images/covers/fifa23/small/standard-ng.webp", trailer = "https://www.youtube.com/watch?v=o3V-GvvzjE4"},
            new Game { GameId = 12, GameName = "God of War", Description = "An action-adventure game that follows Kratos and his son Atreus as they journey through Norse mythology to fulfill a personal quest.", ReleaseDate = new DateOnly(2018, 4, 20), AccessibilitiesIds = [1,2,3], CategoryId = [1,2,3], thumbnail = "https://upload.wikimedia.org/wikipedia/en/a/a7/God_of_War_4_cover.jpg", trailer = "https://www.youtube.com/watch?v=K0u_kAWLJOA"}
        );
        // Ensure EF maps Feedback entity to the existing database table and columns
        modelBuilder.Entity<Feedback>().ToTable("Feedback");
        modelBuilder.Entity<Feedback>().Property(f => f.FeedbackDate).HasColumnName("ReviewDate");
    }

}
