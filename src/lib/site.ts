import { getCategories, getProducts, type Product } from "@/lib/api";

// The site's public address: used in canonical links, share previews and structured data
export const SITE_URL = "https://mayurproducts.in";
export const SITE_NAME = "Care By Mayur";
export const DEFAULT_DESCRIPTION =
  "Care By Mayur makes floor cleaners, dishwash, toilet cleaners and other home cleaning products at its own factory in Chhatral, Gujarat. Retail and bulk packs, direct from Navkar Chemicals.";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const BUSINESS = {
  name: SITE_NAME,
  legalName: "Navkar Chemicals",
  phone: "+91-82006-13891",
  email: "navkarchemicals.info@gmail.com",
  foundingDate: "2017",
  address: {
    streetAddress: "22-23, Shreji Estate, Nr. Ambavpura Road, G.I.D.C. Chhatral",
    addressLocality: "Chhatral, Ta. Kalol",
    addressRegion: "Gujarat",
    postalCode: "382729",
    addressCountry: "IN",
  },
};

// Structured data that tells search engines who runs the site and how to reach them
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: BUSINESS.name,
  legalName: BUSINESS.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: OG_IMAGE,
  description: DEFAULT_DESCRIPTION,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  foundingDate: BUSINESS.foundingDate,
  address: { "@type": "PostalAddress", ...BUSINESS.address },
};

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "product";
};

// Title, description, canonical link and share-preview tags for one page
export function pageHead({ title, description, path, image, type = "website" }: PageMetaInput) {
  const url = `${SITE_URL}${path}`;
  const img = image || OG_IMAGE;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
      { property: "og:image", content: img },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: img },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

// Search results show about 155 characters of a description
export function shortText(text: string, max = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 80 ? cut.lastIndexOf(" ") : cut.length)}…`;
}

// Product photos are stored full size on Cloudinary (often 2 MB). Ask Cloudinary for a
// copy that is only as wide as needed, in the best format the browser supports.
export function optimizedImage(url: string, width: number, extra = "") {
  if (!url || !url.includes("res.cloudinary.com") || !url.includes("/upload/")) return url;
  const t = ["f_auto", "q_auto", `w_${width}`, extra || "c_limit"].join(",");
  return url.replace("/upload/", `/upload/${t}/`);
}

export function slugify(name: string) {
  return (
    name
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "product"
  );
}

export type CatalogProduct = Product & { slug: string };
export type Catalog = { products: CatalogProduct[]; categories: string[] };

// Give every product a web address made from its name. Products are listed oldest first,
// so a second product with the same name gets its id added and existing links never change.
export function withSlugs(products: Product[]): CatalogProduct[] {
  const used = new Set<string>();
  const slugById = new Map<number, string>();
  for (const p of [...products].sort((a, b) => a.id - b.id)) {
    let slug = slugify(p.name);
    if (used.has(slug)) slug = `${slug}-${p.id}`;
    used.add(slug);
    slugById.set(p.id, slug);
  }
  // Keep the order the API gave
  return products.map((p) => ({ ...p, slug: slugById.get(p.id)! }));
}

// Products and categories for a page, or null when the API cannot be reached
export async function loadCatalog(): Promise<Catalog | null> {
  try {
    const [cats, prods] = await Promise.all([getCategories(), getProducts()]);
    // Names typed in the admin can carry stray spaces; they would show in titles and break filters
    const products = prods.map((p) => ({ ...p, name: p.name.trim(), category: p.category.trim() }));
    return { categories: cats.map((c) => c.name.trim()), products: withSlugs(products) };
  } catch {
    return null;
  }
}
