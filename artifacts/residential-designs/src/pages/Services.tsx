import { PageLayout } from "@/components/layout/PageLayout";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      id: "custom",
      title: "Custom Home Design",
      subtitle: "Start with a blank canvas",
      desc: "Work directly with Stephen to create a one-of-a-kind home tailored specifically to your family, your lot, your style, and your budget. We take your ideas, magazine clippings, and Pinterest boards and translate them into a cohesive, buildable plan.",
      img: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=1000",
      alt: "Beautiful open concept home interior",
    },
    {
      id: "stock",
      title: "Stock House Plans",
      subtitle: "Proven designs, ready to go",
      desc: "Browse our portfolio of beautiful, functional pre-designed plans. Stock plans are an excellent way to save time and design fees while still getting a high-quality home. Many of our stock plans have been built multiple times, proving their livability.",
      img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1000",
      alt: "House floor plan blueprints",
    },
    {
      id: "modifications",
      title: "House Plan Modifications",
      subtitle: "Make it yours",
      desc: "Found a plan you almost love? We can adjust any existing plan to better fit your life. Whether you need to stretch the garage, reconfigure the kitchen, add a bedroom, or change the exterior style, we make the modifications seamlessly.",
      img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1000",
      alt: "Drafting tools on a plan",
    },
    {
      id: "additions",
      title: "Additions & Renovations",
      subtitle: "Grow in place",
      desc: "Love your neighborhood but outgrown your house? We help homeowners think through additions and major renovations. A successful addition looks like it was always part of the original home, and that requires careful architectural planning.",
      img: "https://images.unsplash.com/photo-1448630360428-1451af11677c?auto=format&fit=crop&q=80&w=1000",
      alt: "House undergoing renovation or framing",
    },
    {
      id: "commercial",
      title: "Small Commercial Design",
      subtitle: "Business spaces that work",
      desc: "We also offer design services for select small commercial projects in South Mississippi. We understand the specific needs of professional offices, boutique retail, and small service buildings, focusing on both curb appeal and functional workflow.",
      img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000",
      alt: "Small commercial office building exterior",
    },
  ];

  return (
    <PageLayout>
      <section className="bg-secondary py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-6">Our Services</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive residential design solutions tailored to your specific needs, from scratch to finish.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {services.map((service, index) => {
              const isEven = index % 2 !== 0;
              return (
                <div key={service.id} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                  <div className={`order-2 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <FadeIn direction={isEven ? "left" : "right"}>
                      <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">{service.subtitle}</h2>
                      <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">{service.title}</h3>
                      <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                        {service.desc}
                      </p>
                      <Link href="/contact">
                        <Button variant="outline">Discuss This Service</Button>
                      </Link>
                    </FadeIn>
                  </div>
                  <div className={`order-1 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <FadeIn direction={isEven ? "right" : "left"}>
                      <div className="relative">
                        <div className={`absolute inset-0 bg-secondary rounded-2xl transform ${isEven ? '-translate-x-4' : 'translate-x-4'} translate-y-4 -z-10`} />
                        <img 
                          src={service.img} 
                          alt={service.alt}
                          className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
                        />
                      </div>
                    </FadeIn>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-center">
        <div className="max-w-3xl mx-auto px-4">
          <FadeIn>
            <h2 className="text-3xl font-display font-bold text-white mb-6">Need Construction Plans Prepared?</h2>
            <p className="text-white/80 text-lg mb-8">
              Regardless of which service you choose, the end result is a complete, detailed set of construction documents. Our plans are known by local builders for their clarity and practicality.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Contact Us Today
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageLayout>
  );
}
