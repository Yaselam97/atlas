using Atlas.Api.Models;

namespace Atlas.Api.Data;

public static class AtlasSeed
{
    public static void SeedProducts(AtlasDbContext db)
    {
        if (db.Products.Any()) return; // già seeded

        var products = new List<Product>
        {
            new() {
                Brand = "BYPHASSE", Category = "beauty", Kind = "spray",
                NameFr = "Spray Kératine liquide",    NameAr = "بخاخ كيراتين",
                NameIt = "Spray Cheratina liquida",   NameEn = "Liquid Keratin Spray",
                NameEs = "Spray Queratina líquida",
                DescFr = "Cheveux secs · sans rinçage · 250ml", DescAr = "للشعر الجاف · 250 مل",
                DescIt = "Capelli secchi · 250ml",    DescEn = "Dry hair · leave-in · 250ml",
                DescEs = "Cabello seco · 250ml",
                Price = 9.00m, Stock = 20,
            },
            new() {
                Brand = "NUXE", Category = "beauty", Kind = "cream",
                NameFr = "Crème hydratante visage",   NameAr = "كريم مرطب للوجه",
                NameIt = "Crema viso idratante",      NameEn = "Face hydration cream",
                NameEs = "Crema hidratante facial",
                DescFr = "Hydratation 24h · 200ml",   DescAr = "ترطيب 24 ساعة · 200 مل",
                DescIt = "Idratazione 24h · 200ml",   DescEn = "24h hydration · 200ml",
                DescEs = "Hidratación 24h · 200ml",
                Price = 7.00m, Stock = 15,
            },
            new() {
                Brand = "L'ORÉAL", Category = "beauty", Kind = "serum",
                NameFr = "Sérum éclat Vitamine C",    NameAr = "سيروم فيتامين سي",
                NameIt = "Siero illuminante Vit. C",  NameEn = "Vitamin C glow serum",
                NameEs = "Sérum Vitamina C",
                DescFr = "Anti-taches · 30ml",        DescAr = "ضد البقع · 30 مل",
                DescIt = "Anti-macchie · 30ml",       DescEn = "Dark spots · 30ml",
                DescEs = "Antimanchas · 30ml",
                Price = 14.50m, Stock = 9,
            },
            new() {
                Brand = "ACTION", Category = "home", Kind = "candle",
                NameFr = "Bougie parfumée vanille",   NameAr = "شمعة فانيلا",
                NameIt = "Candela profumata vaniglia", NameEn = "Vanilla scented candle",
                NameEs = "Vela vainilla",
                DescFr = "Cire végétale · 180g · 40h", DescAr = "180غ · 40 ساعة",
                DescIt = "Cera vegetale · 180g",      DescEn = "Plant wax · 180g · 40h",
                DescEs = "Cera vegetal · 180g",
                Price = 6.50m, Stock = 32,
            },
            new() {
                Brand = "PRIMARK HOME", Category = "home", Kind = "towel",
                NameFr = "Drap de bain en coton",     NameAr = "منشفة قطنية",
                NameIt = "Asciugamano in cotone",     NameEn = "Cotton bath towel",
                NameEs = "Toalla de algodón",
                DescFr = "100% coton · 70x140cm",     DescAr = "100٪ قطن",
                DescIt = "100% cotone · 70x140cm",    DescEn = "100% cotton · 70x140cm",
                DescEs = "100% algodón · 70x140cm",
                Price = 12.00m, Stock = 18,
            },
            new() {
                Brand = "MAISONS", Category = "home", Kind = "diffuser",
                NameFr = "Diffuseur oud & ambre",     NameAr = "مرطّب عود وعنبر",
                NameIt = "Diffusore oud & ambra",     NameEn = "Oud & amber diffuser",
                NameEs = "Difusor oud y ámbar",
                DescFr = "Roseaux · 100ml",           DescAr = "أعواد · 100 مل",
                DescIt = "Bastoncini · 100ml",        DescEn = "Reeds · 100ml",
                DescEs = "Varillas · 100ml",
                Price = 18.00m, Stock = 6,
            },
            new() {
                Brand = "PRIMARK", Category = "fashion", Kind = "tee",
                NameFr = "T-shirt coton bio",         NameAr = "تيشيرت قطن عضوي",
                NameIt = "T-shirt cotone bio",        NameEn = "Organic cotton tee",
                NameEs = "Camiseta orgánica",
                DescFr = "Coupe droite · 4 coloris",  DescAr = "4 ألوان",
                DescIt = "Taglio dritto · 4 colori",  DescEn = "Straight cut · 4 colors",
                DescEs = "4 colores",
                Price = 8.50m, Stock = 40,
            },
            new() {
                Brand = "PRIMARK", Category = "fashion", Kind = "dress",
                NameFr = "Robe d'été en lin",         NameAr = "فستان كتان",
                NameIt = "Abito estivo in lino",      NameEn = "Linen summer dress",
                NameEs = "Vestido de lino",
                DescFr = "Lin lavé · S — L",          DescAr = "S - L",
                DescIt = "Lino lavato · S — L",       DescEn = "Washed linen · S — L",
                DescEs = "Lino lavado · S — L",
                Price = 19.00m, Stock = 12,
            },
            new() {
                Brand = "C&A", Category = "fashion", Kind = "sweater",
                NameFr = "Pull tricot doux",          NameAr = "سترة صوف",
                NameIt = "Maglione morbido",          NameEn = "Soft knit sweater",
                NameEs = "Jersey suave",
                DescFr = "Col rond · S — XL",         DescAr = "S - XL",
                DescIt = "Girocollo · S — XL",        DescEn = "Crew · S — XL",
                DescEs = "Cuello redondo · S — XL",
                Price = 22.00m, Stock = 7,
            },
            new() {
                Brand = "PRIMARK", Category = "fashion", Kind = "tee",
                NameFr = "Pyjama coton imprimé",      NameAr = "بيجامة قطن مطبوعة",
                NameIt = "Pigiama cotone stampato",   NameEn = "Printed cotton pyjamas",
                NameEs = "Pijama algodón estampado",
                DescFr = "Coton doux · S — XL",       DescAr = "قطن ناعم · S - XL",
                DescIt = "Cotone morbido · S — XL",   DescEn = "Soft cotton · S — XL",
                DescEs = "Algodón suave · S — XL",
                Price = 16.00m, Stock = 12,
            },
            new() {
                Brand = "ACTION", Category = "beauty", Kind = "cream",
                NameFr = "Masque argan & kératine",   NameAr = "قناع الأرغان والكيراتين",
                NameIt = "Maschera argan & cheratina", NameEn = "Argan & keratin mask",
                NameEs = "Mascarilla argán & keratina",
                DescFr = "Nutrition intense · 300ml", DescAr = "تغذية مكثفة · 300 مل",
                DescIt = "Nutrimento intenso · 300ml", DescEn = "Intense nutrition · 300ml",
                DescEs = "Nutrición intensa · 300ml",
                Price = 8.00m, Stock = 16,
            },
        };

        db.Products.AddRange(products);
        db.SaveChanges();
    }
}