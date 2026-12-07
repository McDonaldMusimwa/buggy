using Microsoft.EntityFrameworkCore;
using Platform.Api.Models;

namespace Platform.Api.Data;

public sealed class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();

    public DbSet<Organisation> Organisations => Set<Organisation>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>()
            .HasIndex(user => user.Email)
            .IsUnique();

        modelBuilder.Entity<Organisation>()
            .HasOne(organisation => organisation.Owner)
            .WithMany(user => user.OwnedOrganisations)
            .HasForeignKey(organisation => organisation.OwnerId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
