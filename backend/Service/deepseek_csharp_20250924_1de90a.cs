using NumberGuessingGame.Models;
using NumberGuessingGame.Data;

namespace NumberGuessingGame.Services
{
    public interface IGameService
    {
        GameSession StartNewGame();
        GuessResult MakeGuess(Guid gameId, int guessedNumber);
        List<GameRecord> GetLeaderboard();
    }

    public class GameService : IGameService
    {
        private readonly Dictionary<Guid, GameSession> _activeGames;
        private readonly GameDbContext _context;

        public GameService(GameDbContext context)
        {
            _activeGames = new Dictionary<Guid, GameSession>();
            _context = context;
        }

        public GameSession StartNewGame()
        {
            var random = new Random();
            var targetNumber = random.Next(1, 101);
            var gameSession = new GameSession
            {
                Id = Guid.NewGuid(),
                TargetNumber = targetNumber,
                StartTime = DateTime.UtcNow,
                Attempts = 0
            };

            _activeGames[gameSession.Id] = gameSession;
            return gameSession;
        }

        public GuessResult MakeGuess(Guid gameId, int guessedNumber)
        {
            if (guessedNumber < 1 || guessedNumber > 100)
                throw new ArgumentException("O número deve estar entre 1 e 100");

            if (!_activeGames.TryGetValue(gameId, out var gameSession))
                throw new KeyNotFoundException("Jogo não encontrado");

            gameSession.Attempts++;

            if (guessedNumber == gameSession.TargetNumber)
            {
                var result = new GuessResult
                {
                    IsCorrect = true,
                    Message = $"Parabéns! Você acertou em {gameSession.Attempts} tentativas.",
                    Attempts = gameSession.Attempts
                };

                SaveGameRecord(gameSession);
                _activeGames.Remove(gameId);
                return result;
            }

            return new GuessResult
            {
                IsCorrect = false,
                Message = guessedNumber < gameSession.TargetNumber ? 
                         "Tente um número maior!" : "