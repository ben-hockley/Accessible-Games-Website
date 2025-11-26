using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace AccessibleGamesWebsite.Server.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddDummyGames : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Games",
                columns: new[] { "GameId", "AccessibilitiesIds", "CategoryId", "Description", "GameName", "ReleaseDate" },
                values: new object[,]
                {
                    { 1, 1, 1, "A sandbox game that allows players to build and explore virtual worlds made of blocks.", "Minecraft", new DateOnly(2011, 11, 18) },
                    { 2, 2, 2, "An open-world adventure game where players explore the kingdom of Hyrule and complete quests to save Princess Zelda.", "The Legend of Zelda: Breath of the Wild", new DateOnly(2017, 3, 3) },
                    { 3, 3, 4, "A farming simulation game where players can grow crops, raise animals, and build relationships with the townspeople.", "Stardew Valley", new DateOnly(2016, 2, 26) },
                    { 4, 4, 1, "A platformer game that follows a young woman named Madeline as she climbs a mountain while dealing with her inner struggles.", "Celeste", new DateOnly(2018, 1, 25) },
                    { 5, 5, 1, "A team-based multiplayer first-person shooter where players choose from a roster of heroes with unique abilities to complete objectives.", "Overwatch", new DateOnly(2016, 5, 24) },
                    { 6, 1, 4, "A life simulation game where players can create and customize their own island paradise, interact with anthropomorphic animal villagers, and participate in various activities.", "Animal Crossing: New Horizons", new DateOnly(2020, 3, 20) },
                    { 7, 2, 3, "A rogue-like dungeon crawler where players control Zagreus, the son of Hades, as he attempts to escape the Underworld.", "Hades", new DateOnly(2020, 9, 17) },
                    { 8, 3, 4, "A life simulation game where players create and control virtual people, build homes, and guide them through various life experiences.", "The Sims 4", new DateOnly(2014, 9, 2) },
                    { 9, 4, 1, "A battle royale game where players compete to be the last person or team standing on an ever-shrinking map.", "Fortnite", new DateOnly(2017, 7, 21) },
                    { 10, 5, 5, "A turn-based strategy game where players build and expand their own civilization from ancient times to the modern era.", "Civilization VI", new DateOnly(2016, 10, 21) },
                    { 11, 1, 6, "A football simulation game that features realistic gameplay, licensed teams and players, and various game modes including career mode and ultimate team.", "FIFA 23", new DateOnly(2022, 9, 27) },
                    { 12, 2, 2, "An action-adventure game that follows Kratos and his son Atreus as they journey through Norse mythology to fulfill a personal quest.", "God of War", new DateOnly(2018, 4, 20) }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 9);

            migrationBuilder.DeleteData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 10);

            migrationBuilder.DeleteData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 11);

            migrationBuilder.DeleteData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 12);
        }
    }
}
