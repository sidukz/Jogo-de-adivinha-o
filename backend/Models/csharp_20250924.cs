namespace NumberGuessingGame.Models
{
    public class GameSession
    {
        public Guid Id { get; set; }
        public int TargetNumber { get; set; }
        public int Attempts { get; set; }
        public DateTime StartTime { get; set; }
    }

    public class GuessResult
    {
        public bool IsCorrect { get; set; }
        public string Message { get; set; } = string.Empty;
        public int Attempts { get; set; }
    }

    public class GameRecord
    {
        public Guid Id { get; set; }
        public string PlayerName { get; set; } = "Jogador";
        public int Attempts { get; set; }
        public TimeSpan Duration { get; set; }
        public DateTime GameDate { get; set; }
    }
}