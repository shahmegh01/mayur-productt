import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Factory, Package, Truck, ShieldCheck, Star } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedSection, AnimatedCounter } from "@/components/AnimatedSection";
import {
  DEFAULT_DESCRIPTION,
  businessJsonLd,
  loadCatalog,
  optimizedImage,
  pageHead,
} from "@/lib/site";
import {
  fadeUp,
  fadeUpSmall,
  fadeIn,
  scaleIn,
  slideInLeft,
  slideInRight,
  staggerContainer,
  viewportOnce,
  EASE,
} from "@/lib/motion";

export const Route = createFileRoute("/")({
  // Loaded on the server, so the product range is in the page search engines receive
  loader: async () => {
    const catalog = await loadCatalog();
    if (!catalog)
      return {
        homeCategories: [] as HomeCategory[],
        heroProducts: [] as HeroProduct[],
        productCount: 0,
      };
    // One photo from each of the first three categories for the hero, so it shows the range
    const heroProducts: HeroProduct[] = [];
    for (const name of catalog.categories) {
      const p = catalog.products.find((x) => x.category === name && x.image);
      if (p) heroProducts.push({ name: p.name, slug: p.slug, image: p.image });
      if (heroProducts.length === 3) break;
    }
    return {
      heroProducts,
      productCount: catalog.products.length,
      homeCategories: catalog.categories
        .map((name) => {
          const inCategory = catalog.products.filter((p) => p.category === name);
          return {
            name,
            img: inCategory.find((p) => p.image)?.image ?? "",
            count: inCategory.length,
          };
        })
        .filter((c) => c.count > 0),
    };
  },
  head: () => {
    const head = pageHead({
      title: "Care By Mayur | Home Cleaning Products Manufacturer in Gujarat",
      description: DEFAULT_DESCRIPTION,
      path: "/",
    });
    head.meta.push({ "script:ld+json": businessJsonLd } as never);
    return head;
  },
  component: Home,
});

// A category card on the home page: a category from the database with a picture of one of its products
type HomeCategory = { name: string; img: string; count: number };
type HeroProduct = { name: string; slug: string; image: string };

// How the three hero photos are fanned out: below the text on phones, beside it on desktop
const heroCardLayout = [
  { className: "left-0 top-10 lg:top-16 z-10", rotate: -8, float: 10, delay: 0.2 },
  {
    className:
      "left-[calc(50%-4.5rem)] sm:left-[calc(50%-6rem)] lg:left-[calc(50%-7.5rem)] top-0 z-30",
    rotate: 0,
    float: 14,
    delay: 0,
  },
  { className: "right-0 top-12 lg:top-20 z-20", rotate: 8, float: 8, delay: 0.4 },
];

const heroWords = ["Trusted", "Cleaning", "Solutions,"];

function Home() {
  // Empty when there is nothing to show or the API could not be reached
  const { homeCategories, heroProducts, productCount } = Route.useLoaderData();

  return (
    <SiteLayout>
      {/* ── HERO ─────────────────────────────────────────────── */}
      {/* Drawn with CSS instead of a stretched photo, so it is sharp on every screen */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-navy via-navy to-[#13284a] text-white">
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <motion.div
          className="absolute top-0 right-0 w-[260px] h-[260px] lg:w-[600px] lg:h-[600px] bg-orange/15 lg:bg-orange/20 rounded-full blur-3xl pointer-events-none"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, x: ["0%", "3%", "0%"], y: ["0%", "-2%", "0%"] }}
          transition={{
            opacity: { duration: 1 },
            scale: { duration: 1 },
            x: { duration: 14, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 14, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{ translateY: "-33%", translateX: "25%" }}
        />
        <div className="absolute bottom-0 left-0 w-[220px] h-[220px] lg:w-[400px] lg:h-[400px] bg-orange/10 rounded-full blur-3xl translate-y-1/3 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 pt-10 pb-12 lg:py-28 lg:min-h-[70vh] grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* LEFT — text */}
          <div className="max-w-2xl text-left">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-medium mb-5 lg:mb-6 border border-white/20"
            >
              <Factory className="w-3.5 h-3.5 text-orange" aria-hidden="true" />
              Manufacturing Since 2017 · Gujarat
            </motion.span>

            {/* Not animated: the headline must be visible as soon as the page arrives */}
            <h1 className="text-[2.1rem] leading-[1.15] sm:text-5xl lg:text-6xl font-bold sm:leading-tight mb-4 lg:mb-5">
              <span className="block">{heroWords.join(" ")}</span>{" "}
              <span className="text-orange block">Factory to You.</span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5, ease: EASE }}
              className="text-base lg:text-lg text-white/75 mb-7 lg:mb-8 max-w-lg leading-relaxed"
            >
              Care By Mayur manufactures premium home cleaning products — trusted by customers
              across India for quality, reliability and everyday value.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.5, ease: EASE }}
              className="flex flex-wrap gap-3"
            >
              <Link to="/products">
                <Button
                  size="lg"
                  className="bg-orange hover:bg-orange-light text-white font-semibold px-7 relative overflow-hidden group"
                >
                  <span className="relative z-10">View Our Products →</span>
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/60 text-white bg-transparent hover:bg-white hover:text-navy font-semibold px-7"
                >
                  Contact Us
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* RIGHT — real product photos, gently floating (under the text on phones) */}
          {heroProducts.length === 3 && (
            <div
              className="relative h-[290px] sm:h-[380px] lg:h-[460px] w-full max-w-[21rem] sm:max-w-md mx-auto lg:max-w-none"
              aria-label="Some of our products"
            >
              {heroProducts.map((p, i) => {
                const l = heroCardLayout[i];
                return (
                  <motion.div
                    key={p.slug}
                    className={`absolute w-36 sm:w-48 lg:w-60 ${l.className}`}
                    initial={{ opacity: 0, y: 40, rotate: l.rotate }}
                    animate={{ opacity: 1, y: [0, -l.float, 0], rotate: l.rotate }}
                    transition={{
                      opacity: { duration: 0.6, delay: 0.3 + l.delay },
                      y: {
                        duration: 6 + i,
                        delay: 0.3 + l.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                  >
                    <Link
                      to="/products/$slug"
                      params={{ slug: p.slug }}
                      className="group block rounded-2xl lg:rounded-3xl bg-white p-1.5 lg:p-2 shadow-2xl shadow-black/40 ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-2"
                    >
                      <img
                        src={optimizedImage(p.image, 480, "c_fill,h_600,g_auto")}
                        alt={p.name}
                        width={480}
                        height={600}
                        decoding="async"
                        className="w-full aspect-[4/5] object-cover rounded-xl lg:rounded-2xl"
                      />
                      <span className="block px-1.5 lg:px-2 pt-1.5 lg:pt-2 pb-0.5 lg:pb-1 text-xs lg:text-sm font-semibold text-navy truncate group-hover:text-orange transition-colors">
                        {p.name}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
              {productCount > 0 && (
                <div className="absolute bottom-0 inset-x-0 z-40 flex justify-center">
                  <motion.div
                    className="rounded-full bg-orange px-4 py-1.5 lg:px-5 lg:py-2 text-xs lg:text-sm font-semibold shadow-lg"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 0.4, ease: EASE }}
                  >
                    {productCount} products · Retail & Bulk
                  </motion.div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── ABOUT STRIP ──────────────────────────────────────── */}
      <AnimatedSection className="border-y border-border bg-secondary" variants={fadeIn}>
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-navy font-medium">
            <Factory className="w-5 h-5 text-orange shrink-0" />
            Gujarat-based manufacturer. Quality cleaning products for every home.
          </div>
          <Link to="/about" className="text-sm font-semibold text-orange hover:underline">
            Read our story →
          </Link>
        </div>
      </AnimatedSection>

      {/* ── PRODUCT CATEGORIES ───────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center mb-12" variants={fadeUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-3">Our Product Range</h2>
            <p className="text-muted-foreground">Manufactured with care, trusted in every home</p>
          </AnimatedSection>

          {homeCategories.length > 0 && (
            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              variants={staggerContainer(0.08)}
            >
              {homeCategories.map((c) => (
                <motion.div key={c.name} variants={fadeUpSmall}>
                  <Link
                    to="/products"
                    search={{ category: c.name }}
                    className="group block rounded-2xl border border-border bg-white hover:shadow-xl hover:border-orange/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                  >
                    <div className="w-full h-48 relative overflow-hidden bg-muted">
                      {c.img && (
                        <motion.img
                          src={optimizedImage(c.img, 600)}
                          alt={c.name}
                          width={600}
                          height={384}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-lg text-navy mb-1">{c.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {c.count} product{c.count !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}

          <AnimatedSection className="text-center mt-8" variants={fadeUp} delay={0.1}>
            <Link to="/products">
              <Button className="bg-orange hover:bg-orange-light text-white px-8">
                View All Products →
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── WHY CHOOSE (alternating slide-in) ────────────────── */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center mb-12" variants={fadeUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-3">Why Choose Mayur</h2>
            <p className="text-muted-foreground">Quality you can trust, service you can rely on</p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Factory,
                title: "Factory Direct",
                desc: "Manufactured with care and consistent quality control",
                img: "/why/factory.jpg",
              },
              {
                icon: Package,
                title: "Trusted Formulas",
                desc: "Proven formulations used in homes across India",
                img: "/why/formulas.jpg",
              },
              {
                icon: Truck,
                title: "Reliable Supply",
                desc: "Consistent availability, every single time",
                img: "/why/supply.jpg",
              },
              {
                icon: ShieldCheck,
                title: "Quality Assured",
                desc: "Every batch tested before it reaches you",
                img: "/why/quality.jpg",
              },
            ].map((f, i) => (
              <AnimatedSection
                key={f.title}
                variants={i % 2 === 0 ? slideInLeft : slideInRight}
                delay={i * 0.08}
              >
                <div className="bg-white rounded-2xl border border-border hover:shadow-lg transition-shadow h-full overflow-hidden flex flex-col">
                  <div className="h-40 w-full relative">
                    <img src={f.img} alt={f.title} className="w-full h-full object-cover" />
                    <div className="absolute -bottom-5 left-6 w-12 h-12 rounded-xl bg-orange flex items-center justify-center shadow-md border-4 border-white">
                      <f.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="p-6 pt-8 flex-1">
                    <h3 className="font-bold text-navy mb-2">{f.title}</h3>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS COUNTER ────────────────────────────────────── */}
      <section className="py-16 bg-navy text-white">
        <div className="max-w-5xl mx-auto px-4 lg:px-8">
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={staggerContainer(0.1)}
          >
            {[
              // Counted from the products in the admin, so it is always right
              ...(productCount > 0 ? [{ value: productCount, suffix: "", label: "Products" }] : []),
              { value: 2017, suffix: "", label: "Established" },
              { value: 100, suffix: "%", label: "Quality Checked" },
              { value: 24, suffix: "hr", label: "Response Time" },
            ].map((s) => (
              <motion.div key={s.label} variants={fadeUpSmall}>
                <div className="text-3xl md:text-4xl font-bold text-orange mb-1">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </div>
                <div className="text-sm text-white/70">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <AnimatedSection variants={fadeUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-navy text-center mb-12">
              What Our Customers Say
            </h2>
          </AnimatedSection>

          <motion.div
            className="grid md:grid-cols-3 gap-5"
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={staggerContainer(0.1)}
          >
            {[
              {
                name: "Rakesh Patel",
                role: "Customer · Ahmedabad",
                quote:
                  "Mayur products have been a consistent choice for us. Great quality and always available.",
              },
              {
                name: "Suresh Reddy",
                role: "Customer · Hyderabad",
                quote:
                  "Very good range of cleaning products. The floor cleaner and dishwash gel are excellent.",
              },
              {
                name: "Anita Sharma",
                role: "Customer · Jaipur",
                quote:
                  "Reliable brand. Great value for money and the team is always responsive to queries.",
              },
            ].map((t) => (
              <motion.div key={t.name} variants={fadeUpSmall}>
                <div className="bg-white rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow h-full">
                  <div className="flex gap-0.5 mb-3" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <Star
                        key={n}
                        className="w-4 h-4 fill-orange text-orange"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-navy/80 italic leading-relaxed mb-5">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange/20 flex items-center justify-center font-bold text-orange">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-navy text-sm">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── BOTTOM CTA ───────────────────────────────────────── */}
      {/* No top padding: the testimonials above already leave enough space */}
      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 lg:px-8">
          <AnimatedSection variants={scaleIn}>
            <div className="bg-gradient-to-br from-navy to-navy/90 rounded-3xl p-10 text-white text-center shadow-2xl">
              <h2 className="text-3xl font-bold mb-3">Interested in our products?</h2>
              <p className="text-white/70 mb-6">
                Browse our full range or get in touch with us directly.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/products">
                  <Button
                    size="lg"
                    className="bg-orange hover:bg-orange-light text-white font-semibold"
                  >
                    Browse Products
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/60 text-white bg-transparent hover:bg-white hover:text-navy font-semibold"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </SiteLayout>
  );
}
