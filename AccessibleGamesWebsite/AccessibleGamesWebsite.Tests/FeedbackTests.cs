using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http.Json;
using System.Threading.Tasks;
using AccessibleGamesWebsite.Server.Dtos;
using AccessibleGamesWebsite.Server.Entities;
using Xunit;

namespace AccessibleGamesWebsite.Tests;

public class FeedbackTests : IClassFixture<TestWebApplicationFactory>
{
	private readonly TestWebApplicationFactory _factory;

	public FeedbackTests(TestWebApplicationFactory factory)
	{
		_factory = factory;
	}

	[Fact]
	public void CreateFeedbackDto_Defaults_Are_Null_And_Setters_Work()
	{
		var dto = new CreateFeedbackDto();

		Assert.Null(dto.Name);
		Assert.Null(dto.Subject);
		Assert.Null(dto.Message);
		Assert.Null(dto.FeedbackDate);
		Assert.Null(dto.UserId);

		dto.Name = "n";
		dto.Subject = "s";
		dto.Message = "m";
		dto.FeedbackDate = "2025-12-02";
		dto.UserId = "u";

		Assert.Equal("n", dto.Name);
		Assert.Equal("s", dto.Subject);
		Assert.Equal("m", dto.Message);
		Assert.Equal("2025-12-02", dto.FeedbackDate);
		Assert.Equal("u", dto.UserId);
	}

	[Fact]
	public void Feedback_Entity_Assignment_And_DateOnly_Behaviour()
	{
		var f = new Feedback
		{
			FeedbackId = 10,
			Name = "Name",
			Subject = "Sub",
			Message = "Msg",
			FeedbackDate = DateOnly.Parse("2025-12-02"),
			UserId = "user-1"
		};

		Assert.Equal(10, f.FeedbackId);
		Assert.Equal("Name", f.Name);
		Assert.Equal("Sub", f.Subject);
		Assert.Equal("Msg", f.Message);
		Assert.Equal(DateOnly.Parse("2025-12-02"), f.FeedbackDate);
		Assert.Equal("user-1", f.UserId);

		var next = f.FeedbackDate.AddDays(1);
		Assert.Equal(DateOnly.Parse("2025-12-03"), next);
	}

	[Fact]
	public async Task PostPluralEndpoint_Creates_Feedback_With_Parsed_Date_And_Returns_Created()
	{
		using var client = _factory.CreateClient();

		var dto = new CreateFeedbackDto
		{
			Name = "Alice",
			Subject = "Hello",
			Message = "This is a test",
			FeedbackDate = "2025-12-02",
			UserId = "client-user"
		};

		var resp = await client.PostAsJsonAsync("/api/feedbacks/", dto);
		Assert.Equal(HttpStatusCode.Created, resp.StatusCode);

		var created = await resp.Content.ReadFromJsonAsync<Feedback>();
		Assert.NotNull(created);
		Assert.Equal(dto.Name, created!.Name);
		Assert.Equal(dto.Subject, created.Subject);
		Assert.Equal(dto.Message, created.Message);
		Assert.Equal(DateOnly.Parse("2025-12-02"), created.FeedbackDate);
		Assert.Equal(dto.UserId, created.UserId);

		// GET by id returns the same record
		var get = await client.GetAsync($"/api/feedbacks/{created.FeedbackId}");
		Assert.Equal(HttpStatusCode.OK, get.StatusCode);

		var fetched = await get.Content.ReadFromJsonAsync<Feedback>();
		Assert.NotNull(fetched);
		Assert.Equal(created.FeedbackId, fetched!.FeedbackId);
		Assert.Equal(created.Name, fetched.Name);
	}

	[Fact]
	public async Task PostPluralEndpoint_With_Invalid_Date_Uses_UtcNow()
	{
		using var client = _factory.CreateClient();

		var dto = new CreateFeedbackDto
		{
			Name = "Bob",
			Subject = "S",
			Message = "M",
			FeedbackDate = "not-a-date",
			UserId = "bob"
		};

		var before = DateOnly.FromDateTime(DateTime.UtcNow);
		var resp = await client.PostAsJsonAsync("/api/feedbacks/", dto);
		Assert.Equal(HttpStatusCode.Created, resp.StatusCode);
		var created = await resp.Content.ReadFromJsonAsync<Feedback>();
		Assert.NotNull(created);

		// server uses DateOnly.FromDateTime(DateTime.UtcNow) when parse fails
		var after = DateOnly.FromDateTime(DateTime.UtcNow);
		// created.FeedbackDate should be either before or equal to after, and >= before
		Assert.True(created!.FeedbackDate >= before && created.FeedbackDate <= after);
	}

	[Fact]
	public async Task PostPluralEndpoint_Missing_Required_Fields_Returns_BadRequest()
	{
		using var client = _factory.CreateClient();

		var dto = new CreateFeedbackDto
		{
			Name = "",
			Subject = null,
			Message = "",
			UserId = "u"
		};

		var resp = await client.PostAsJsonAsync("/api/feedbacks/", dto);
		Assert.Equal(HttpStatusCode.BadRequest, resp.StatusCode);
	}

	[Fact]
	public async Task Put_And_Delete_Work_For_Feedback()
	{
		using var client = _factory.CreateClient();

		// Create a new feedback first
		var dto = new CreateFeedbackDto
		{
			Name = "Carol",
			Subject = "Orig",
			Message = "OrigMsg",
			UserId = "carol"
		};

		var createResp = await client.PostAsJsonAsync("/api/feedbacks/", dto);
		Assert.Equal(HttpStatusCode.Created, createResp.StatusCode);
		var created = await createResp.Content.ReadFromJsonAsync<Feedback>();
		Assert.NotNull(created);

		// Update it
		var updated = new Feedback
		{
			FeedbackId = created!.FeedbackId,
			Name = "Carol Updated",
			Subject = "Updated",
			Message = "UpdatedMsg",
			FeedbackDate = DateOnly.Parse("2025-12-05"),
			UserId = "carol"
		};

		var putResp = await client.PutAsJsonAsync($"/api/feedbacks/{created.FeedbackId}", updated);
		Assert.Equal(HttpStatusCode.OK, putResp.StatusCode);

		var getResp = await client.GetAsync($"/api/feedbacks/{created.FeedbackId}");
		Assert.Equal(HttpStatusCode.OK, getResp.StatusCode);
		var fetched = await getResp.Content.ReadFromJsonAsync<Feedback>();
		Assert.NotNull(fetched);
		Assert.Equal("Carol Updated", fetched!.Name);
		Assert.Equal(DateOnly.Parse("2025-12-05"), fetched.FeedbackDate);

		// Delete
		var delResp = await client.DeleteAsync($"/api/feedbacks/{created.FeedbackId}");
		Assert.Equal(HttpStatusCode.OK, delResp.StatusCode);

		var getAfterDel = await client.GetAsync($"/api/feedbacks/{created.FeedbackId}");
		Assert.Equal(HttpStatusCode.NotFound, getAfterDel.StatusCode);
	}
}





