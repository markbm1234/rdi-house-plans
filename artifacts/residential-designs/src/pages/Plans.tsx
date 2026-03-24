import { PageLayout } from "@/components/layout/PageLayout";
import { SEOHead } from "@/components/SEOHead";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    id: 1,
    planId: "HPG-2402N",
    name: "The Windlass Grove",
    sqft: "2,402",
    beds: 4,
    baths: 3.5,
    image: "/images/hpg-2402n.jpg",
    link: "https://houseplangallery.com/products/hpg-2402n-1",
    category: "stock",
  },
  {
    id: 2,
    planId: "HPG-20213N",
    name: "The Palmetto Bend",
    sqft: "2,021",
    beds: 3,
    baths: 2.5,
    image: "/images/hpg-20213n.jpg",
    link: "https://houseplangallery.com/products/hpg-20213n-1",
    category: "stock",
  },
  {
    id: 3,
    planId: "HPG-1600C",
    name: "The Pine Forrest",
    sqft: "1,600",
    beds: 3,
    baths: 2,
    image: "/images/hpg-1600c.jpg",
    link: "https://houseplangallery.com/products/hpg-1600c-1",
    category: "stock",
  },
  {
    id: 4,
    planId: "HPG-1817",
    name: "The Shenandoah",
    sqft: "1,817",
    beds: 3,
    baths: 2,
    image: "/images/hpg-1817.jpg",
    link: "https://houseplangallery.com/products/hpg-1817-1",
    category: "stock",
  },
  {
    id: 5,
    planId: "HPG-1020B",
    name: "The Hillside Creek",
    sqft: "1,020",
    beds: 2,
    baths: 2,
    image: "/images/hpg-1020b.jpg",
    link: "https://houseplangallery.com/products/hpg-1020b-1",
    category: "stock",
  },
  {
    id: 6,
    planId: "HPG-1800-9B",
    name: "The Dunham",
    sqft: "1,800",
    beds: 3,
    baths: 2.5,
    image: "/images/hpg-18009b.jpg",
    link: "https://houseplangallery.com/products/hpg-18009b-1",
    category: "stock",
  },
  {
    id: 7,
    planId: "HPG-2107N",
    name: "The Moss Creek Hollow",
    sqft: "2,107",
    beds: 3,
    baths: 2.5,
    image: "/images/hpg-2107n.png",
    link: "https://houseplangallery.com/products/hpg-2107n-1",
    category: "stock",
  },
  {
    id: 8,
    planId: "HPG-2755N",
    name: "The Bramblewick",
    sqft: "2,755",
    beds: 4,
    baths: 3.5,
    image: "/images/hpg-2755n.jpg",
    link: "https://houseplangallery.com/products/hpg-2755n-1",
    category: "stock",
  },
  {
    id: 9,
    planId: "HPG-1800-9BN",
    name: "The Blackberry Run",
    sqft: "1,800",
    beds: 3,
    baths: 2.5,
    image: "/images/hpg-18009bn.jpg",
    link: "https://houseplangallery.com/products/hpg-18009bn-1",
    category: "stock",
  },
  {
    id: 10,
    planId: "HPG-1600CN",
    name: "The Hickory Glen",
    sqft: "1,600",
    beds: 3,
    baths: 2,
    image: "/images/hpg-1600cn.jpg",
    link: "https://houseplangallery.com/products/hpg-1600cn-1",
    category: "stock",
  },
  {
    id: 11,
    planId: "HPG-1020BN",
    name: "The Driftwood Trail",
    sqft: "1,020",
    beds: 2,
    baths: 2,
    image: "/images/hpg-1020bn.png",
    link: "https://houseplangallery.com/products/hpg-1020bn-1",
    category: "stock",
  },
  {
    id: 12,
    planId: "HPG-872N",
    name: "The Silverleaf Trail",
    sqft: "872",
    beds: 1,
    baths: 1.5,
    image: "/images/hpg-872n.png",
    link: "https://houseplangallery.com/products/hpg-872n-1",
    category: "stock",
  },
  {
    id: 13,
    planId: "HPG-1800-9N",
    name: "The Magnolia Bluff",
    sqft: "1,800",
    beds: 3,
    baths: 2,
    image: "/images/hpg-18009n.jpg",
    link: "https://houseplangallery.com/products/hpg-1800-9n-1",
    category: "stock",
  },
  {
    id: 14,
    planId: "HPG-1817N",
    name: "The Spruce Meadow",
    sqft: "1,817",
    beds: 3,
    baths: 2,
    image: "/images/hpg-1817n.jpg",
    link: "https://houseplangallery.com/products/hpg-1817n-1",
    category: "stock",
  },
  {
    id: 15,
    planId: "HPG-2000DN",
    name: "The Thistlebank",
    sqft: "2,000",
    beds: 4,
    baths: 3,
    image: "/images/hpg-2000dn.jpg",
    link: "https://houseplangallery.com/products/hpg-2000dn-1",
    category: "stock",
  },
  {
    id: 16,
    planId: "HPG-1416CN",
    name: "The Aspen Grove",
    sqft: "1,416",
    beds: 3,
    baths: 2,
    image: "/images/hpg-1416cn.jpg",
    link: "https://houseplangallery.com/products/hpg-1416cn-1",
    category: "stock",
  },
  {
    id: 17,
    planId: "HPG-1800EN",
    name: "The Wild Fern Cove",
    sqft: "1,800",
    beds: 3,
    baths: 2.5,
    image: "/images/hpg-1800en.png",
    link: "https://houseplangallery.com/products/hpg-1800en-1",
    category: "stock",
  },
  {
    id: 18,
    planId: "HPG-1870N",
    name: "The Timber Shade",
    sqft: "1,870",
    beds: 3,
    baths: 2.5,
    image: "/images/hpg-1870n.png",
    link: "https://houseplangallery.com/products/hpg-1870n-1",
    category: "stock",
  },
  {
    id: 19,
    planId: "HPG-1640N",
    name: "The Pinecone Bluff",
    sqft: "1,640",
    beds: 3,
    baths: 2,
    image: "/images/hpg-1640n.jpg",
    link: "https://houseplangallery.com/products/hpg-1640n-1",
    category: "stock",
  },
  {
    id: 20,
    planId: "HPG-1800CN",
    name: "The Misty Ridge",
    sqft: "1,800",
    beds: 3,
    baths: 2,
    image: "/images/hpg-1800cn.jpg",
    link: "https://houseplangallery.com/products/hpg-1800cn-1",
    category: "stock",
  },
];

const CATEGORIES = [
  { id: "all", label: "All Plans" },
  { id: "stock", label: "Stock Plans" },
];

const COLLECTION_PAGE_SCHEMA = {
  "@type": "CollectionPage",
  "name": "Stock House Plans in Hattiesburg, MS | Residential Designs",
  "url": "https://www.residentialdesigns.com/plans",
  "description": "Browse stock house plans from Residential Designs, or ask Stephen Mathis, CPBD to modify a plan to fit your lot, budget, and lifestyle.",
  "mainEntity": {
    "@type": "ItemList",
    "name": "Stock House Plans from Residential Designs",
    "itemListElement": PLANS.map((plan, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": plan.name,
      "url": plan.link,
      "description": `${plan.sqft} sq ft · ${plan.beds} bed · ${plan.baths} bath — ${plan.planId}`
    }))
  }
};

const ITEM_LIST_SCHEMA = {
  "@type": "ItemList",
  "name": "Stock House Plans",
  "itemListElement": PLANS.map((plan, i) => ({
    "@type": "ListItem",
    "position": i + 1,
    "name": plan.name,
    "url": plan.link
  }))
};

export default function Plans() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredPlans = PLANS.filter(plan => 
    activeCategory === "all" ? true : plan.category === activeCategory
  );

  return (
    <PageLayout>
      <SEOHead
        title="Stock House Plans in Hattiesburg, MS | Residential Designs"
        description="Browse stock house plans from Residential Designs, or ask Stephen Mathis, CPBD to modify a plan to fit your lot, budget, and lifestyle."
        canonical="https://www.residentialdesigns.com/plans"
        schemas={[COLLECTION_PAGE_SCHEMA, ITEM_LIST_SCHEMA]}
      />
      <section className="bg-secondary py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-6">Browse Our House Plans</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
              Stock house plans for homeowners in Hattiesburg and South Mississippi. Each plan can be used as-is or modified to fit your lot, lifestyle, and budget.
            </p>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              Many clients start with a plan they like, then work with Stephen to adjust room sizes, porch layouts, rooflines, or garage placement. If you don't see exactly what you need, a fully custom design is always an option.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 bg-background min-h-[600px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filters */}
          <FadeIn delay={0.1}>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 border-2",
                    activeCategory === cat.id 
                      ? "bg-primary border-primary text-primary-foreground" 
                      : "bg-transparent border-border text-muted-foreground hover:border-primary hover:text-primary"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredPlans.map((plan, index) => (
              <FadeIn key={plan.id} delay={index * 0.05} direction="up">
                <div className="bg-card rounded-2xl border border-border/50 overflow-hidden group hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={plan.image} 
                      alt={`${plan.name} — ${plan.planId} stock house plan, ${plan.sqft} sq ft, ${plan.beds} bed ${plan.baths} bath`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-foreground shadow-sm">
                      {plan.planId}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-display text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{plan.name}</h3>
                    <p className="text-primary font-medium mb-4 text-sm">{plan.planId}</p>
                    
                    <div className="grid grid-cols-3 gap-4 mb-6 border-y border-border py-4 mt-auto">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-foreground">{plan.sqft}</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Sq Ft</p>
                      </div>
                      <div className="text-center border-l border-border">
                        <p className="text-2xl font-bold text-foreground">{plan.beds}</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Beds</p>
                      </div>
                      <div className="text-center border-l border-border">
                        <p className="text-2xl font-bold text-foreground">{plan.baths}</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Baths</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <a
                        href={plan.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center rounded-lg border-2 border-primary text-primary font-semibold px-6 py-3 text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                      >
                        View Plan Details
                      </a>
                      <Link
                        href={`/contact?plan=${plan.planId}`}
                        className="w-full inline-flex items-center justify-center rounded-lg bg-secondary border border-border text-foreground font-medium px-6 py-2.5 text-sm hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                      >
                        Ask About Modifying This Plan
                      </Link>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {filteredPlans.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No plans found for this category.</p>
            </div>
          )}

        </div>
      </section>

      {/* Custom CTA */}
      <section className="py-20 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Don't see exactly what you want?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We can modify any of these plans, or start from scratch to design a custom home that perfectly fits your vision.
            </p>
            <Link href="/process">
              <Button>Learn About Our Process</Button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageLayout>
  );
}
