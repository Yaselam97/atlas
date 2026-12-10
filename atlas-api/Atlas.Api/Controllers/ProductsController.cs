using Atlas.Api.Data;
using Atlas.Api.Dtos;
using Atlas.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Atlas.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController(AtlasDbContext db) : ControllerBase
{
    // ── GET /api/products ── pubblico ────────────────────────────────────────
    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? category)
    {
        var query = db.Products.AsQueryable();

        if (!string.IsNullOrEmpty(category))
            query = query.Where(p => p.Category == category);

        var products = await query
            .OrderBy(p => p.CreatedAt)
            .Select(p => ToResponse(p))
            .ToListAsync();

        return Ok(products);
    }

    // ── GET /api/products/{id} ── pubblico ───────────────────────────────────
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var p = await db.Products.FindAsync(id);
        if (p is null) return NotFound();
        return Ok(ToResponse(p));
    }

    // ── POST /api/products ── solo admin ─────────────────────────────────────
    [HttpPost]
    [Authorize(Roles = "admin")]
    public async Task<IActionResult> Create(ProductCreateRequest req)
    {
        var product = new Product
        {
            Brand = req.Brand,
            Category = req.Category,
            Kind = req.Kind,
            NameFr = req.NameFr,
            NameAr = req.NameAr,
            NameIt = req.NameIt,
            NameEn = req.NameEn,
            NameEs = req.NameEs,
            DescFr = req.DescFr,
            DescAr = req.DescAr,
            DescIt = req.DescIt,
            DescEn = req.DescEn,
            DescEs = req.DescEs,
            Price = req.Price,
            Stock = req.Stock,
        };

        db.Products.Add(product);
        await db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = product.Id }, ToResponse(product));
    }

    // ── PATCH /api/products/{id} ── solo admin ───────────────────────────────
    [HttpPatch("{id:guid}")]
    [Authorize(Roles = "admin")]
    public async Task<IActionResult> Update(Guid id, ProductUpdateRequest req)
    {
        var p = await db.Products.FindAsync(id);
        if (p is null) return NotFound();

        if (req.Brand is not null) p.Brand = req.Brand;
        if (req.Category is not null) p.Category = req.Category;
        if (req.Kind is not null) p.Kind = req.Kind;
        if (req.NameFr is not null) p.NameFr = req.NameFr;
        if (req.NameAr is not null) p.NameAr = req.NameAr;
        if (req.NameIt is not null) p.NameIt = req.NameIt;
        if (req.NameEn is not null) p.NameEn = req.NameEn;
        if (req.NameEs is not null) p.NameEs = req.NameEs;
        if (req.DescFr is not null) p.DescFr = req.DescFr;
        if (req.DescAr is not null) p.DescAr = req.DescAr;
        if (req.DescIt is not null) p.DescIt = req.DescIt;
        if (req.DescEn is not null) p.DescEn = req.DescEn;
        if (req.DescEs is not null) p.DescEs = req.DescEs;
        if (req.Price is not null) p.Price = req.Price.Value;
        if (req.Stock is not null) p.Stock = req.Stock.Value;

        p.UpdatedAt = DateTime.UtcNow;
        await db.SaveChangesAsync();
        return Ok(ToResponse(p));
    }

    // ── DELETE /api/products/{id} ── solo admin ──────────────────────────────
    [HttpDelete("{id:guid}")]
    [Authorize(Roles = "admin")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var p = await db.Products.FindAsync(id);
        if (p is null) return NotFound();
        db.Products.Remove(p);
        await db.SaveChangesAsync();
        return NoContent();
    }

    // ── POST /api/products/upload ── solo admin ──────────────────────────────
    [HttpPost("upload")]
    [Authorize(Roles = "admin")]
    public async Task<IActionResult> Upload(IFormFile file)
    {
        if (file.Length == 0) return BadRequest("File vuoto");

        var ext = Path.GetExtension(file.FileName).ToLower();
        var allowed = new[] { ".jpg", ".jpeg", ".png", ".webp" };
        if (!allowed.Contains(ext)) return BadRequest("Formato non supportato");

        var fileName = $"{Guid.NewGuid()}{ext}";
        var path = Path.Combine("wwwroot", "uploads", fileName);

        await using var stream = System.IO.File.Create(path);
        await file.CopyToAsync(stream);

        return Ok(new { url = $"/uploads/{fileName}" });
    }

    private static ProductResponse ToResponse(Product p) => new(
        p.Id, p.Brand, p.Category, p.Kind,
        p.NameFr, p.NameAr, p.NameIt, p.NameEn, p.NameEs,
        p.DescFr, p.DescAr, p.DescIt, p.DescEn, p.DescEs,
        p.Price, p.Stock, p.ImageUrl);
}