import { useEffect, useState } from "react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { fadeUpSmall, staggerContainer, EASE } from "@/lib/motion";
import { loadCatalog, optimizedImage, pageHead } from "@/lib/site";

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    return {
      category: typeof search.category === "string" ? search.category : undefined,
    };
  },
  // Loaded on the server, so the products are in the page search engines receive
  loader: () => loadCatalog(),
  head: () =>
    pageHead({
      title: "Products: Floor Cleaner, Dishwash, Toilet Cleaner | Care By Mayur",
      description:
        "See all Care By Mayur home cleaning products: floor cleaners, dishwash, toilet and bathroom cleaners and more, in retail and bulk packs. Send a query for prices.",
      path: "/products",
    }),
  component: Products,
});

function Products() {
  const search = Route.useSearch();
  const catalog = Route.useLoaderData();
  const router = useRouter();
  const [activeCat, setActiveCat] = useState(search.category || "All");

  useEffect(() => {
    if (search.category) setActiveCat(search.category);
  }, [search.category]);

  const products = catalog?.products ?? [];
  const categories = catalog ? ["All", ...catalog.categories] : [];

  // A link can name a category that no longer exists; show everything instead of an empty page
  const cat = categories.includes(activeCat) ? activeCat : "All";
  const filtered = cat === "All" ? products : products.filter((p) => p.category === cat);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="bg-navy text-white py-14">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Our Products</h1>
          <p className="text-white/80 text-lg">
            Premium cleaning formulations in retail and bulk packs
          </p>
        </div>
      </section>

      {!catalog ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 px-4 text-center">
          <p className="font-semibold text-navy">We couldn't load the products right now.</p>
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
      ) : (
        <>
          {/* Category Filter — sliding pill indicator */}
          <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 overflow-x-auto">
              <LayoutGroup>
                <div className="flex gap-2 min-w-max">
                  {categories.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setActiveCat(c)}
                      className={`relative px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                        cat === c ? "text-white" : "text-navy hover:text-orange"
                      }`}
                    >
                      {cat === c && (
                        <motion.span
                          layoutId="cat-pill"
                          className="absolute inset-0 bg-orange rounded-full shadow-sm"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">
                        {c}
                        {c !== "All" && (
                          <span className="ml-1.5 text-xs opacity-70">
                            ({products.filter((p) => p.category === c).length})
                          </span>
                        )}
                      </span>
                    </button>
                  ))}
                </div>
              </LayoutGroup>
            </div>
          </section>

          {/* Products grid */}
          <section className="py-10">
            <div className="max-w-7xl mx-auto px-4 lg:px-8">
              <p className="text-sm text-muted-foreground mb-5">
                Showing <span className="font-semibold text-navy">{filtered.length}</span> product
                {filtered.length !== 1 ? "s" : ""}
                {cat !== "All" && (
                  <>
                    {" "}
                    in <span className="font-semibold text-orange">{cat}</span>
                  </>
                )}
              </p>

              <motion.div
                key={cat}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
                initial={false}
                animate="show"
                variants={staggerContainer(0.06)}
              >
                <AnimatePresence mode="popLayout">
                  {filtered.map((p, i) => (
                    <motion.div
                      key={p.id}
                      layout
                      variants={fadeUpSmall}
                      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="bg-white rounded-2xl border border-border hover:shadow-xl transition-shadow overflow-hidden group"
                    >
                      <Link
                        to="/products/$slug"
                        params={{ slug: p.slug }}
                        className="block relative h-52 overflow-hidden bg-gray-50"
                      >
                        <img
                          src={optimizedImage(p.image, 600)}
                          alt={p.name}
                          width={600}
                          height={416}
                          loading={i < 3 ? "eager" : "lazy"}
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 right-3 text-xs bg-white/95 text-navy font-semibold px-2.5 py-1 rounded-full shadow">
                          {p.category}
                        </span>
                      </Link>
                      <div className="p-5">
                        <h2 className="font-bold text-navy text-base mb-1.5">
                          <Link
                            to="/products/$slug"
                            params={{ slug: p.slug }}
                            className="hover:text-orange transition-colors"
                          >
                            {p.name}
                          </Link>
                        </h2>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {p.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {(p.packs ?? []).map((pk) => (
                            <span
                              key={pk.size}
                              className="text-xs px-2 py-0.5 bg-orange/10 text-orange rounded-md font-medium"
                            >
                              {pk.size}
                            </span>
                          ))}
                        </div>
                        <Link
                          to="/products/$slug"
                          params={{ slug: p.slug }}
                          className="flex w-full items-center justify-center rounded-md bg-navy hover:bg-navy/90 text-white text-sm h-9 font-medium transition-colors"
                        >
                          View Details & Query
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>
        </>
      )}
    </SiteLayout>
  );
}
