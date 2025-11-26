using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace AccessibleGamesWebsite.Server.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddFavouriteGameRelation : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateIndex(
                name: "IX_Favourites_GameId",
                table: "Favourites",
                column: "GameId");

            migrationBuilder.AddForeignKey(
                name: "FK_Favourites_Games_GameId",
                table: "Favourites",
                column: "GameId",
                principalTable: "Games",
                principalColumn: "GameId",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Favourites_Games_GameId",
                table: "Favourites");

            migrationBuilder.DropIndex(
                name: "IX_Favourites_GameId",
                table: "Favourites");
        }
    }
}
