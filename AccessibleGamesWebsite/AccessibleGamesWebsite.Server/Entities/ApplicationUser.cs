using Microsoft.AspNetCore.Identity;

namespace AccessibleGamesWebsite.Server.Entities
{
    public class ApplicationUser : IdentityUser
    {
        // Navigation property for the reviews written by the user
        public ICollection<Review>? Reviews { get; set; } = new List<Review>();
    
    }
}
