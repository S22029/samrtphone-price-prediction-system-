
export function getRecommendation(spec, price) {
  if (spec.processor >= 3 && spec.ram >= 12) {
    return "🔥 Best for Gaming & Heavy Users";
  }
  if (price < 25000) {
    return "💰 Great Budget Choice";
  }
  return "👍 Balanced Performance for Daily Use";
}

export function predictPrice(spec) {
  let price = 15000;

  price += spec.ram * 2000;
  price += spec.storage * 50;
  price += spec.processor * 10000;

  if (spec.brand === "Apple") price *= 2;
  if (spec.brand === "Samsung") price *= 1.5;

  return Math.round(price);
}