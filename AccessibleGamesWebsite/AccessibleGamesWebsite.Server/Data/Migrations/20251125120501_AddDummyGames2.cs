using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace AccessibleGamesWebsite.Server.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddDummyGames2 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "CategoryId",
                table: "Games",
                type: "TEXT",
                nullable: false,
                oldClrType: typeof(int),
                oldType: "INTEGER");

            migrationBuilder.AlterColumn<string>(
                name: "AccessibilitiesIds",
                table: "Games",
                type: "TEXT",
                nullable: false,
                oldClrType: typeof(int),
                oldType: "INTEGER");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 1,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { "[1]", "[1]" });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 2,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { "[2]", "[2]" });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 3,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { "[3]", "[4]" });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 4,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { "[4]", "[1]" });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 5,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { "[5]", "[1]" });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 6,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { "[1]", "[4]" });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 7,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { "[2]", "[3]" });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 8,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { "[3]", "[4]" });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 9,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { "[4]", "[1]" });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 10,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { "[5]", "[5]" });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 11,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { "[1]", "[6]" });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 12,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { "[1,2,3]", "[1,2,3]" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<int>(
                name: "CategoryId",
                table: "Games",
                type: "INTEGER",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "TEXT");

            migrationBuilder.AlterColumn<int>(
                name: "AccessibilitiesIds",
                table: "Games",
                type: "INTEGER",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "TEXT");

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 1,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { 1, 1 });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 2,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { 2, 2 });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 3,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { 3, 4 });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 4,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { 4, 1 });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 5,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { 5, 1 });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 6,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { 1, 4 });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 7,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { 2, 3 });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 8,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { 3, 4 });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 9,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { 4, 1 });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 10,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { 5, 5 });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 11,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { 1, 6 });

            migrationBuilder.UpdateData(
                table: "Games",
                keyColumn: "GameId",
                keyValue: 12,
                columns: new[] { "AccessibilitiesIds", "CategoryId" },
                values: new object[] { 2, 2 });
        }
    }
}
