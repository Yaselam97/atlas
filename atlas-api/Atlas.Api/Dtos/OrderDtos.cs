namespace Atlas.Api.Dtos;

public record OrderItemRequest(Guid ProductId, int Qty);

public record OrderCreateRequest(
    string CustomerName, string Phone, string City,
    string Address, string PaymentMethod, string CycleDate,
    string Note, List<OrderItemRequest> Items);

public record OrderItemResponse(
    Guid ProductId, string ProductName, int Qty, decimal PriceAtTime);

public record OrderResponse(
    Guid Id, string CustomerName, string Phone, string City,
    string Address, string PaymentMethod, string CycleDate,
    string Status, decimal Total, string Note,
    DateTime CreatedAt, List<OrderItemResponse> Items);

public record OrderStatusRequest(string Status);
public record OrderNoteRequest(string Note);