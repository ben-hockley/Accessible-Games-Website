using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace AccessibleGamesWebsite.Server.Data.Migrations
{
    /// <inheritdoc />
    public partial class imagesAddedToCards2 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 3,
                column: "thumbnail",
                value: "https://upload.wikimedia.org/wikipedia/en/f/fd/Logo_of_Stardew_Valley.png");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 4,
                column: "thumbnail",
                value: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/header.jpg?t=1714089525");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 6,
                column: "thumbnail",
                value: "https://animalcrossingworld.com/wp-content/uploads/2020/02/animal-crossing-new-horizons-key-artwork-january-2020-9000wide-790x444.jpg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 7,
                column: "thumbnail",
                value: "https://www.rpgfan.com/wp-content/uploads/2020/08/Hades-Cover-Art.jpg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 8,
                column: "thumbnail",
                value: "https://i.etsystatic.com/40271594/r/il/2ba170/6143825903/il_1588xN.6143825903_dkzv.jpg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 9,
                column: "thumbnail",
                value: "https://upload.wikimedia.org/wikipedia/en/a/ae/Fortnite_Save_The_World.jpg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 10,
                column: "thumbnail",
                value: "https://upload.wikimedia.org/wikipedia/en/3/3b/Civilization_VI_cover_art.jpg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 11,
                column: "thumbnail",
                value: "https://fifauteam.com/images/covers/fifa23/small/standard-ng.webp");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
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
        }
    }
}
