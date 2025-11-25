using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace AccessibleGamesWebsite.Server.Data.Migrations
{
    /// <inheritdoc />
    public partial class imagesAddedToCards : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "thumbnail",
                table: "Games",
                type: "TEXT",
                nullable: false,
                defaultValue: "");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 1,
                column: "thumbnail",
                value: "https://upload.wikimedia.org/wikipedia/en/b/b6/Minecraft_2024_cover_art.png");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 2,
                column: "thumbnail",
                value: "https://upload.wikimedia.org/wikipedia/en/c/c6/The_Legend_of_Zelda_Breath_of_the_Wild.jpg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 3,
                column: "thumbnail",
                value: "https://upload.wikimedia.org/wikipedia/en/f/fd/Stardew_Valley_cover_art.jpg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 4,
                column: "thumbnail",
                value: "https://upload.wikimedia.org/wikipedia/en/9/9b/Celeste_cover_art.jpg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 5,
                column: "thumbnail",
                value: "https://upload.wikimedia.org/wikipedia/en/5/51/Overwatch_cover_art.jpg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 6,
                column: "thumbnail",
                value: "https://upload.wikimedia.org/wikipedia/en/0/0d/Animal_Crossing_New_Horizons.jpg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 7,
                column: "thumbnail",
                value: "https://upload.wikimedia.org/wikipedia/en/6/6b/Hades_cover_art.jpg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 8,
                column: "thumbnail",
                value: "https://upload.wikimedia.org/wikipedia/en/5/5e/The_Sims_4_Cover_Art.jpg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 9,
                column: "thumbnail",
                value: "https://upload.wikimedia.org/wikipedia/en/thumb/0/09/Fortnite_cover_art.jpg/220px-Fortnite_cover_art.jpg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 10,
                column: "thumbnail",
                value: "https://upload.wikimedia.org/wikipedia/en/7/7f/Civilization_VI_cover_art.jpg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 11,
                column: "thumbnail",
                value: "https://upload.wikimedia.org/wikipedia/en/5/51/FIFA_23_Cover_Art.jpg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 12,
                column: "thumbnail",
                value: "https://upload.wikimedia.org/wikipedia/en/a/a7/God_of_War_4_cover.jpg");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "thumbnail",
                table: "Games");
        }
    }
}
