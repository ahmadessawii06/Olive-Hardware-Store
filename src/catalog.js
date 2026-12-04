export const catalogUrls = {
  cpu: "/api/cpus.json",
  gpu: "/api/gpus.json",
  case: "/api/cases.json",
  ram: "/api/ram.json",
  motherboard: "/api/motherboards.json",
  popular: "/api/popular.json",
};

// The catalog has no brand field. Match names and known chip families.
export const brandPatterns = {
  nvidia: /\b(?:nvidia|geforce|[gr]tx\s*\d)/i,
  amd: /\b(?:amd|ryzen|radeon)\b/i,
  intel: /\bintel\b/i,
  asus: /\basus\b/i,
  corsair: /\bcorsair\b/i,
  samsung: /\bsamsung\b/i,
  "western-digital": /\bwestern digital\b/i,
  nzxt: /\bnzxt\b/i,
  "g-skill": /\bg[. -]?skill\b/i,
  noctua: /\bnoctua\b/i,
  evga: /\bevga\b/i,
};

export async function fetchProducts(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("Failed to fetch data");
  return response.json();
}

export async function fetchBrandProducts(slug, signal) {
  const pattern = brandPatterns[slug];
  const groups = await Promise.all(
    Object.entries(catalogUrls).map(async ([category, url]) => {
      const products = await fetchProducts(url, signal);
      return products
        .filter(({ name }) => pattern.test(name))
        .map((item) => ({ ...item, category }));
    }),
  );
  return groups.flat();
}
