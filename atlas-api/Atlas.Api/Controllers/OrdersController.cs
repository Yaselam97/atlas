using Atlas.Api.Data;
using Atlas.Api.Dtos;
using Atlas.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Atlas.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdersController(AtlasDbContext db) : ControllerBase
{
    // ── POST /api/orders ── pubblico (cliente crea ordine) ───────────────────
    [HttpPost]
    public async Task<IActionResult> Create(OrderCreateRequest req)
    {
        if (req.Items.Count == 0)
            return BadRequest(new { message = "Nessun articolo nell'ordine" });

        // Verifica prodotti e calcola totale
        decimal total = 0;
        var items = new List<OrderItem>();

        foreach (var item in req.Items)
        {
            if (item.Qty < 1 || item.Qty > 100)
                return BadRequest(new { message = "Quantità non valida" });

            var product = await db.Products.FindAsync(item.ProductId);
            if (product is null)
                return BadRequest(new { message = $"Prodotto {item.ProductId} non trovato" });
            if (product.Stock < item.Qty)
                return BadRequest(new { message = $"{product.NameFr} non disponibile in questa quantità" });

            total += product.Price * item.Qty;
            items.Add(new OrderItem
            {
                ProductId = product.Id,
                Qty = item.Qty,
                PriceAtTime = product.Price,
            });

            // Scala stock
            product.Stock -= item.Qty;
        }

        var order = new Order
        {
            CustomerName = req.CustomerName,
            Phone = req.Phone,
            City = req.City,
            Address = req.Address,
            PaymentMethod = req.PaymentMethod,
            CycleDate = req.CycleDate,
            Note = req.Note,
            Total = total,
            Items = items,
        };

        db.Orders.Add(order);
        await db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = order.Id }, ToResponse(order));
    }

    // ── GET /api/orders/{id} ── pubblico (tracking cliente) ─────────────────
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var order = await db.Orders
            .Include(o => o.Items)
            .ThenInclude(i => i.Product)
            .FirstOrDefaultAsync(o => o.Id == id);

        if (order is null) return NotFound();
        return Ok(ToResponse(order));
    }

    // ── GET /api/admin/orders ── solo admin ──────────────────────────────────
    [HttpGet("/api/admin/orders")]
    [Authorize(Roles = "admin")]
    public async Task<IActionResult> GetAll(
        [FromQuery] string? status,
        [FromQuery] int page = 1,
        [FromQuery] int size = 50)
    {
        var query = db.Orders
            .Include(o => o.Items)
            .ThenInclude(i => i.Product)
            .AsQueryable();

        if (!string.IsNullOrEmpty(status))
            query = query.Where(o => o.Status == status);

        var orders = await query
            .OrderByDescending(o => o.CreatedAt)
            .Skip((page - 1) * size)
            .Take(size)
            .ToListAsync();

        var total = await query.CountAsync();

        return Ok(new { total, page, size, data = orders.Select(ToResponse) });
    }

    // ── PATCH /api/admin/orders/{id}/status ── solo admin ───────────────────
    [HttpPatch("/api/admin/orders/{id:guid}/status")]
    [Authorize(Roles = "admin")]
    public async Task<IActionResult> UpdateStatus(Guid id, OrderStatusRequest req)
    {
        var order = await db.Orders.FindAsync(id);
        if (order is null) return NotFound();

        var valid = new[] { "pending", "paid", "shipped", "delivered" };
        if (!valid.Contains(req.Status))
            return BadRequest(new { message = "Stato non valido" });

        order.Status = req.Status;
        order.UpdatedAt = DateTime.UtcNow;
        await db.SaveChangesAsync();
        return Ok(new { id, status = req.Status });
    }

    // ── PATCH /api/admin/orders/{id}/note ── solo admin ─────────────────────
    [HttpPatch("/api/admin/orders/{id:guid}/note")]
    [Authorize(Roles = "admin")]
    public async Task<IActionResult> UpdateNote(Guid id, OrderNoteRequest req)
    {
        var order = await db.Orders.FindAsync(id);
        if (order is null) return NotFound();

        order.Note = req.Note;
        order.UpdatedAt = DateTime.UtcNow;
        await db.SaveChangesAsync();
        return Ok(new { id, note = req.Note });
    }

    // ── DELETE /api/admin/orders/{id} ── solo admin ──────────────────────────
    [HttpDelete("/api/admin/orders/{id:guid}")]
    [Authorize(Roles = "admin")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var order = await db.Orders.FindAsync(id);
        if (order is null) return NotFound();
        db.Orders.Remove(order);
        await db.SaveChangesAsync();
        return NoContent();
    }

    // ── Mapper ───────────────────────────────────────────────────────────────
    private static OrderResponse ToResponse(Order o) => new(
        o.Id, o.CustomerName, o.Phone, o.City,
        o.Address, o.PaymentMethod, o.CycleDate,
        o.Status, o.Total, o.Note, o.CreatedAt,
        o.Items.Select(i => new OrderItemResponse(
            i.ProductId,
            i.Product?.NameFr ?? string.Empty,
            i.Qty,
            i.PriceAtTime)).ToList());
}