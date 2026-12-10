// Converte formato backend → formato frontend

export function mapProduct(p) {
  return {
    id:       p.id,
    brand:    p.brand,
    cat:      p.category,
    kind:     p.kind,
    name:     { fr: p.nameFr, ar: p.nameAr, it: p.nameIt, en: p.nameEn, es: p.nameEs },
    desc:     { fr: p.descFr, ar: p.descAr, it: p.descIt, en: p.descEn, es: p.descEs },
    price:    p.price,
    stock:    p.stock,
    imageUrl: p.imageUrl ?? '',
  }
}

export function mapProductToRequest(p) {
  return {
    brand:    p.brand,    category: p.cat,      kind:   p.kind,
    nameFr:   p.name.fr,  nameAr:   p.name.ar,  nameIt: p.name.it,
    nameEn:   p.name.en,  nameEs:   p.name.es,
    descFr:   p.desc.fr,  descAr:   p.desc.ar,  descIt: p.desc.it,
    descEn:   p.desc.en,  descEs:   p.desc.es,
    price:    p.price,    stock:    p.stock,
  }
}

export function mapOrder(o) {
  return {
    id:        o.id,
    customer:  o.customerName,
    phone:     o.phone,
    city:      o.city,
    address:   o.address,
    pay:       o.paymentMethod,
    cycle:     o.cycleDate,
    status:    o.status,
    total:     o.total,
    note:      o.note,
    date:      new Date(o.createdAt).toLocaleDateString('fr-FR', {
                 day: 'numeric', month: 'short'
               }),
    lineItems: (o.items ?? []).map(i => ({
      id:    i.productId,
      qty:   i.qty,
      price: i.priceAtTime,
      name:  i.productName,
    })),
  }
}