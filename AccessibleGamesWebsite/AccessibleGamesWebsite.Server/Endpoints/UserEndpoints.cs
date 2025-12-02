using System;
using AccessibleGamesWebsite.Server.Entities;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using AccessibleGamesWebsite.Server.Dtos;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.Data;

namespace AccessibleGamesWebsite.Server.Endpoints;

public static class UserEndpoints
{
    public static RouteGroupBuilder MapUserEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/auth").WithParameterValidation();

        // POST /register = Register a new user
        group.MapPost("/register", async (ApplicationUserDto userDto, UserManager<ApplicationUser> userManager) => 
        {
            // Create user object
            var user = new ApplicationUser
            {
                UserName = userDto.UserName,
                Email = userDto.Email
            };

            // Create user with password
            var result = await userManager.CreateAsync(user, userDto.Password);

            if (!result.Succeeded)
            {
                return Results.BadRequest(new
                {
                    Errors = result.Errors.Select(e => e.Description)
                });
            }

            return Results.Ok(new
            {
                Message = "User registered successfully"
            });
            
        });

        // POST /login = Login a user (Preference email + password)
        group.MapPost("/login", async (
            LoginRequestDto login,
            SignInManager<ApplicationUser> signInManager,
            UserManager<ApplicationUser> userManager
        ) =>
        {
            // Find user by email
            var user = await userManager.FindByEmailAsync(login.Email);
            if (user == null)
                return Results.Unauthorized();

            // Login requires username, so sign in using the username
            var result = await signInManager.PasswordSignInAsync(
                user.UserName!,
                login.Password,
                isPersistent: false,
                lockoutOnFailure: false
            );

            if (!result.Succeeded)
                return Results.Unauthorized();

            return Results.Ok(new
            {
                Message = "Logged in successfully",
                Username = user.UserName
            });
        });

        return group;
    }
}