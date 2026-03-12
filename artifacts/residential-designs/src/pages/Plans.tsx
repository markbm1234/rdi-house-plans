import { PageLayout } from "@/components/layout/PageLayout";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    id: 1,
    name: "The Magnolia",
    sqft: "2,200",
    beds: 3,
    baths: 2,
    type: "Stock Plan",
    style: "Classic Southern Farmhouse",
    image: "https://images.unsplash.com/photo-1583847268964-b28ce7d49f10?auto=format&fit=crop&q=80&w=800",
    category: "stock"
  },
  {
    id: 2,
    name: "The Cypress Ridge",
    sqft: "2,850",
    beds: 4,
    baths: 3,
    type: "Custom Home",
    style: "Modern Transitional",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    category: "custom"
  },
  {
    id: 3,
    name: "The Camellia",
    sqft: "1,650",
    beds: 3,
    baths: 2,
    type: "Stock Plan",
    style: "Cottage Style",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    category: "stock"
  },
  {
    id: 4,
    name: "The Longleaf",
    sqft: "3,400",
    beds: 4,
    baths: 3.5,
    type: "Custom Home",
    style: "Modern Farmhouse",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800",
    category: "custom"
  },
  {
    id: 5,
    name: "Hattiesburg Craftsman",
    sqft: "2,100",
    beds: 3,
    baths: 2,
    type: "Stock Plan",
    style: "Craftsman",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=800",
    category: "stock"
  },
  {
    id: 6,
    name: "Pine Belt Office",
    sqft: "2,400",
    beds: 0,
    baths: 2,
    type: "Small Commercial",
    style: "Professional Office",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    category: "commercial"
  },
  {
    id: 7,
    name: "The Pecan Grove",
    sqft: "2,600",
    beds: 4,
    baths: 2.5,
    type: "Custom Home",
    style: "Traditional Southern",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800",
    category: "custom"
  },
  {
    id: 8,
    name: "The Azalea Cottage",
    sqft: "1,800",
    beds: 3,
    baths: 2,
    type: "Stock Plan",
    style: "Charming Details",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800",
    category: "stock"
  }
];

const CATEGORIES = [
  { id: "all", label: "All Plans" },
  { id: "custom", label: "Custom Homes" },
  { id: "stock", label: "Stock Plans" },
  { id: "commercial", label: "Small Commercial" },
];

export default function Plans() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredPlans = PLANS.filter(plan => 
    activeCategory === "all" ? true : plan.category === activeCategory
  );

  return (
    <PageLayout>
      <section className="bg-secondary py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-6">Plans & Gallery</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore a selection of our stock house plans and custom home designs built across South Mississippi.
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
                      alt={plan.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-foreground shadow-sm">
                      {plan.type}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-display text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{plan.name}</h3>
                    <p className="text-primary font-medium mb-4 text-sm">{plan.style}</p>
                    
                    <div className="grid grid-cols-3 gap-4 mb-6 border-y border-border py-4 mt-auto">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-foreground">{plan.sqft}</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Sq Ft</p>
                      </div>
                      <div className="text-center border-l border-border">
                        <p className="text-2xl font-bold text-foreground">{plan.beds || "-"}</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Beds</p>
                      </div>
                      <div className="text-center border-l border-border">
                        <p className="text-2xl font-bold text-foreground">{plan.baths}</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Baths</p>
                      </div>
                    </div>
                    
                    <Link href="/contact" className="w-full">
                      <Button variant="outline" className="w-full">Inquire About Plan</Button>
                    </Link>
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
