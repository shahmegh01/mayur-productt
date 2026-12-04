import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { CheckCircle2, ChevronRight, MessageCircle } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { QueryForm } from "@/components/QueryForm";
import { BUSINESS, SITE_URL, loadCatalog, optimizedImage, pageHead, shortText } from "@/lib/site";

// One page per product, e.g. /products/floor-cleaner, so each product can be found in search
// and shared on its own. The file name's "products_" keeps it a separate page, not part of /products.
export const Route = createFileRoute("/products_/$slug")({
  loader: async ({ params }) => {
    const catalog = await loadCatalog();
    // API down: show "try again" rather than claiming the product does not exist
    if (!catalog) return { product: null, related: [] };
    const product = catalog.products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    const related = catalog.products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 3);
    return { product, related };
  },
  head: ({ loaderData, params }) => {
    const product = loaderData?.product;
    if (!product) return { meta: [{ title: "Product | Care By Mayur" }] };
    const path = `/products/${params.slug}`;
    const description = shortText(
      product.description ||
        `${product.name} by Care By Mayur, made in Gujarat. Available in retail and bulk packs.`,
    );
    const head = pageHead({
      title: `${product.name} | ${product.category} | Care By Mayur`,
      description,
      path,
      // 1200x630 so WhatsApp and Facebook show a large preview
      image: optimizedImage(product.image, 1200, "c_pad,h_630,b_white"),
      type: "product",
    });
    head.meta.push(
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.description,
          image: optimizedImage(product.image, 1200),
          category: product.category,
          url: `${SITE_URL}${path}`,
          brand: { "@type": "Brand", name: BUSINESS.name },
          manufacturer: { "@id": `${SITE_URL}/#business` },
        },
      } as never,
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
            { "@type": "ListItem", position: 3, name: product.name, item: `${SITE_URL}${path}` },
          ],
        },
      } as never,
    );
    return head;
  },
  component: ProductPage,
});

function ProductPage() {
  const { product, related } = Route.useLoaderData();
  const router = useRouter();

  if (!product)
    return (
      <SiteLayout>
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
          <p className="font-semibold text-navy">We couldn't load this product right now.</p>
          <p className="text-sm text-muted-foreground">
            Please check your connection and try again.
          </p>
          <Button
            onClick={() => router.invalidate()}
            className="bg-orange hover:bg-orange-light text-white"
          >
            Try again
          </Button>
        </div>
      </SiteLayout>
    );

  const whatsapp = `https://wa.me/918200613891?text=${encodeURIComponent(
    `Hello, I am interested in ${product.name}. Please share the price and pack details.`,
  )}`;

  return (
    <SiteLayout>
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="border-b border-border bg-secondary">
        <ol className="max-w-7xl mx-auto px-4 lg:px-8 py-3 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
          <li>
            <Link to="/" className="hover:text-orange">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-4 h-4" />
          </li>
          <li>
            <Link to="/products" className="hover:text-orange">
              Products
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-4 h-4" />
          </li>
          <li>
            <Link
              to="/products"
              search={{ category: product.category }}
              className="hover:text-orange"
            >
              {product.category}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-4 h-4" />
          </li>
          <li className="text-navy font-medium" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <section className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-10 items-start">
          <div className="rounded-3xl overflow-hidden border border-border bg-gray-50">
            <img
              src={optimizedImage(product.image, 900)}
              srcSet={`${optimizedImage(product.image, 600)} 600w, ${optimizedImage(product.image, 900)} 900w, ${optimizedImage(product.image, 1200)} 1200w`}
              sizes="(min-width: 1024px) 600px, 100vw"
              alt={product.name}
              width={900}
              height={900}
              className="w-full h-auto object-cover"
            />
          </div>

          <div>
            <Link
              to="/products"
              search={{ category: product.category }}
              className="inline-block text-xs bg-orange/10 text-orange font-semibold px-3 py-1 rounded-full mb-3 hover:bg-orange/20"
            >
              {product.category}
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-navy mb-4">{product.name}</h1>
            <p className="text-muted-foreground leading-relaxed mb-6 whitespace-pre-line">
              {product.description}
            </p>

            {(product.features ?? []).length > 0 && (
              <>
                <h2 className="font-semibold text-navy text-lg mb-3">Key Features</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-navy/80">
                      <CheckCircle2 className="w-4 h-4 text-orange shrink-0 mt-0.5" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {(product.packs ?? []).length > 0 && (
              <>
                <h2 className="font-semibold text-navy text-lg mb-3">Available Pack Sizes</h2>
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.packs.map((pk) => (
                    <span
                      key={pk.size}
                      className="px-4 py-1.5 rounded-lg border-2 border-orange/30 text-sm font-medium text-navy bg-orange/5"
                    >
                      {pk.size}
                    </span>
                  ))}
                </div>
              </>
            )}

            <div className="rounded-2xl border border-border p-6 bg-white shadow-sm">
              <h2 className="font-bold text-navy text-lg mb-1">Send a Query</h2>
              <p className="text-sm text-muted-foreground">
                Interested? Leave your details and we'll call you back, or{" "}
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-green-600 hover:underline"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  ask on WhatsApp
                </a>
                .
              </p>
              <QueryForm productName={product.name} />
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-12 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <h2 className="text-2xl font-bold text-navy mb-6">More {product.category}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link
                  key={p.id}
                  to="/products/$slug"
                  params={{ slug: p.slug }}
                  className="group bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="h-48 overflow-hidden bg-gray-50">
                    <img
                      src={optimizedImage(p.image, 600)}
                      alt={p.name}
                      width={600}
                      height={384}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-navy group-hover:text-orange transition-colors">
                      {p.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                      {p.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteLayout>
  );
}
