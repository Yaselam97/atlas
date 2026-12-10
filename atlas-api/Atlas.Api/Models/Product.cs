namespace Atlas.Api.Models;

public class Product
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Brand { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty; // beauty | home | fashion
    public string Kind { get; set; } = string.Empty;     // spray | cream | tee | ...
    public string NameFr { get; set; } = string.Empty;
    public string NameAr { get; set; } = string.Empty;
    public string NameIt { get; set; } = string.Empty;
    public string NameEn { get; set; } = string.Empty;
    public string NameEs { get; set; } = string.Empty;
    public string DescFr { get; set; } = string.Empty;
    public string DescAr { get; set; } = string.Empty;
    public string DescIt { get; set; } = string.Empty;
    public string DescEn { get; set; } = string.Empty;
    public string DescEs { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public int Stock { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public ICollection<OrderItem> OrderItems { get; set; } = [];
}