// csharp
using System.Threading.Tasks;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using AccessibleGamesWebsite.Server.Entities;

namespace AccessibleGamesWebsite.Server.Database
{
    public static class AdminSeeder
    {
        public static async Task SeedAsync(IServiceProvider services, IConfiguration config)
        {
            var userManager = services.GetRequiredService<UserManager<ApplicationUser>>();
            var roleManager = services.GetRequiredService<RoleManager<IdentityRole>>();

            var adminRole = config["Seed:AdminRoleName"] ?? "Admin";
            var adminEmail = config["Seed:AdminEmail"] ?? "admin@accessiplay.com";
            var adminUserName = config["Seed:AdminUserName"] ?? adminEmail;
            var adminPassword = config["Seed:AdminPassword"] ?? "Password1!";

            if (!await roleManager.RoleExistsAsync(adminRole))
            {
                var roleResult = await roleManager.CreateAsync(new IdentityRole(adminRole));
                if (!roleResult.Succeeded) return;
            }

            var user = await userManager.FindByEmailAsync(adminEmail);
            if (user == null)
            {
                user = new ApplicationUser { UserName = adminUserName, Email = adminEmail, EmailConfirmed = true };
                var createResult = await userManager.CreateAsync(user, adminPassword);
                if (!createResult.Succeeded) return;
            }

            if (!await userManager.IsInRoleAsync(user, adminRole))
            {
                var addRoleResult = await userManager.AddToRoleAsync(user, adminRole);
                if (!addRoleResult.Succeeded) return;
            }
        }
    }
}