using Microsoft.EntityFrameworkCore;
using NumberGuessingGame.Models;

namespace NumberGuessingGame.Data
{
    public class GameDbContext : DbContext
    {
        public GameDbContext(DbContextOptions<GameDbContext> options) : base(options) { }

        public DbSet<GameRecord> GameRecords { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<GameRecord>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.PlayerName).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Attempts).IsRequired();
                entity.Property(e => e.Duration).IsRequired();
                entity.Property(e => e.GameDate).IsRequired();
            });
        }
    }
}