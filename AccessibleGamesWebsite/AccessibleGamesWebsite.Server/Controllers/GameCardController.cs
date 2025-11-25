using Microsoft.AspNetCore.Mvc;

namespace AccessibleGamesWebsite.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class GameCardController : ControllerBase
    {
        private readonly IHttpClientFactory _httpClientFactory;
        private readonly ILogger<GameCardController> _logger;


        public GameCardController(IHttpClientFactory httpClientFactory, ILogger<GameCardController> logger)
        {
            _httpClientFactory = httpClientFactory;
            _logger = logger;
        }

        [HttpGet(Name = "GetGameCard")]
        public async Task<IActionResult> Get()
        {
            var client = _httpClientFactory.CreateClient();
            HttpResponseMessage response;
            try
            {
                response = await client.GetAsync("http://localhost:5290/api/games");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error while calling games API.");
                return StatusCode(500, "Failed to reach games API.");
            }

            string content;
            try
            {
                content = await response.Content.ReadAsStringAsync();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to read content from games API response.");
                return StatusCode(500, "Failed to read games API response.");
            }

            _logger.LogInformation("Games API returned (status {StatusCode}): {Content}", (int)response.StatusCode, content);

            if (response.IsSuccessStatusCode)
            {
                return Content(content, "application/json");
            }

            return StatusCode((int)response.StatusCode, content);
        }
    }
}