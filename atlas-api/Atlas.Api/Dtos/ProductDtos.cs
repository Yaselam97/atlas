namespace Atlas.Api.Dtos;

public record ProductResponse(
    Guid Id, string Brand, string Category, string Kind,
    string NameFr, string NameAr, string NameIt, string NameEn, string NameEs,
    string DescFr, string DescAr, string DescIt, string DescEn, string DescEs,
    decimal Price, int Stock, string ImageUrl);

public record ProductCreateRequest(
    string Brand, string Category, string Kind,
    string NameFr, string NameAr, string NameIt, string NameEn, string NameEs,
    string DescFr, string DescAr, string DescIt, string DescEn, string DescEs,
    decimal Price, int Stock);

public record ProductUpdateRequest(
    string? Brand, string? Category, string? Kind,
    string? NameFr, string? NameAr, string? NameIt, string? NameEn, string? NameEs,
    string? DescFr, string? DescAr, string? DescIt, string? DescEn, string? DescEs,
    decimal? Price, int? Stock);