using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace AccessibleGamesWebsite.Server.Data.Migrations
{
    /// <inheritdoc />
    public partial class TrailersAdded : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "trailer",
                table: "Games",
                type: "TEXT",
                nullable: false,
                defaultValue: "");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 1,
                column: "trailer",
                value: "https://www.youtube.com/watch?v=MmB9b5njVbA");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 2,
                column: "trailer",
                value: "https://www.youtube.com/watch?v=1rPxiXXxftE");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 3,
                column: "trailer",
                value: "https://www.youtube.com/watch?v=ot7uXNQskhs");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 4,
                column: "trailer",
                value: "https://www.youtube.com/watch?v=iofYDsA2yqg");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 5,
                column: "trailer",
                value: "https://www.youtube.com/watch?v=FqnKB22pOC0");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 6,
                column: "trailer",
                value: "https://www.youtube.com/watch?v=_3YNL0OWio0");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 7,
                column: "trailer",
                value: "https://www.youtube.com/watch?v=91t0ha9x0AE");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 8,
                column: "trailer",
                value: "https://www.youtube.com/watch?v=GJENRAB4ykA");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 9,
                column: "trailer",
                value: "https://www.youtube.com/watch?v=2gUtfBmw86Y");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 10,
                column: "trailer",
                value: "https://www.youtube.com/watch?v=5KdE0p2joJw");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 11,
                column: "trailer",
                value: "https://www.youtube.com/watch?v=o3V-GvvzjE4");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 12,
                column: "trailer",
                value: "https://www.youtube.com/watch?v=K0u_kAWLJOA");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "trailer",
                table: "Games");
        }
    }
}
