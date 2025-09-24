using Microsoft.AspNetCore.Mvc;
using NumberGuessingGame.Services;

namespace NumberGuessingGame.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class GameController : ControllerBase
    {
        private readonly IGameService _gameService;

        public GameController(IGameService gameService)
        {
            _gameService = gameService;
        }

        [HttpPost("start")]
        public IActionResult StartNewGame()
        {
            var gameSession = _gameService.StartNewGame();
            return Ok(new { gameId = gameSession.Id, message = "Novo jogo iniciado!" });
        }

        [HttpPost("{gameId}/guess")]
        public IActionResult MakeGuess(Guid gameId, [FromBody] GuessRequest request)
        {
            try
            {
                var result = _gameService.MakeGuess(gameId, request.Number);
                return Ok(result);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { error = ex.Message });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { error = ex.Message });
            }
        }

        [HttpGet("leaderboard")]
        public IActionResult GetLeaderboard()
        {
            var leaderboard = _gameService.GetLeaderboard();
            return Ok(leaderboard);
        }
    }

    public class GuessRequest
    {
        public int Number { get; set; }
    }
}