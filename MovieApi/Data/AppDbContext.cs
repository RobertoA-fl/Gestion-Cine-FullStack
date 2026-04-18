using Microsoft.EntityFrameworkCore;
using MovieApi.Models;
namespace MovieApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}

    public DbSet<Director> Directors { get; set; }
    public DbSet<Movie> Movies { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Director>().ToTable("director");
        modelBuilder.Entity<Movie>().ToTable("movies");
        modelBuilder.Entity<Movie>()
        .HasOne(m => m.Director)
        .WithMany()
        .HasPrincipalKey(d => d.Name)
        .HasForeignKey(m => m.FKDirector);
    }
}