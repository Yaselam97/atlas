using Atlas.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Atlas.Api.Data;

public class AtlasDbContext(DbContextOptions<AtlasDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderItem> OrderItems => Set<OrderItem>();

    protected override void OnModelCreating(ModelBuilder mb)
    {
        // OrderItem → Order
        mb.Entity<OrderItem>()
            .HasOne(i => i.Order)
            .WithMany(o => o.Items)
            .HasForeignKey(i => i.OrderId)
            .OnDelete(DeleteBehavior.Cascade);

        // OrderItem → Product
        mb.Entity<OrderItem>()
            .HasOne(i => i.Product)
            .WithMany(p => p.OrderItems)
            .HasForeignKey(i => i.ProductId)
            .OnDelete(DeleteBehavior.Restrict);

        // Decimal precision
        mb.Entity<Product>()
            .Property(p => p.Price)
            .HasColumnType("decimal(10,2)");

        mb.Entity<Order>()
            .Property(o => o.Total)
            .HasColumnType("decimal(10,2)");

        mb.Entity<OrderItem>()
            .Property(i => i.PriceAtTime)
            .HasColumnType("decimal(10,2)");

        // Unique email
        mb.Entity<User>()
            .HasIndex(u => u.Email)
            .IsUnique();
    }
}