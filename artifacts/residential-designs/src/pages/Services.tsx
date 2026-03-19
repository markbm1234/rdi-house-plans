import { PageLayout } from "@/components/layout/PageLayout";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { SEOHead } from "@/components/SEOHead";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      id: "custom",
      title: "Custom Home Design",
      subtitle: "Start with a blank canvas",
      desc: "Every custom home begins with understanding how you want to live in the space. Stephen works with you to develop a layout that fits your property, your family's lifestyle, and your long-term needs. Floor plans are refined through conversation, sketches, and revisions until the design works both functionally and structurally. The result is a one-of-a-kind home plan that your builder can confidently take into construction.",
      img: "/images/service-custom.jpg",
      alt: "Beautiful open concept home interior",
    },
    {
      id: "stock",
      title: "Stock House Plans",
      subtitle: "Proven designs, ready to go",
      desc: "Stock house plans provide a strong starting point for many homeowners. Residential Designs offers a growing library of pre-designed plans that combine practical layouts with proven design features. These plans can save time while still delivering homes that feel thoughtful and well proportioned. Many clients choose a stock plan and then modify it to better fit their lot, family needs, or architectural style.",
      img: "/images/service-stock.jpg",
      alt: "House floor plan blueprints",
    },
    {
      id: "modifications",
      title: "House Plan Modifications",
      subtitle: "Make it yours",
      desc: "If you've found a plan you like but it doesn't quite fit your needs, modifications can often solve the problem. Stephen regularly works with homeowners and builders to adjust existing plans—changing room layouts, adding square footage, adjusting rooflines, or adapting the design for a specific lot. This approach allows you to keep the foundation of a design you like while tailoring it to your project.",
      img: "/images/about-drafting.jpg",
      alt: "Drafting tools on a plan",
    },
    {
      id: "commercial",
      title: "Small Commercial Design",
      subtitle: "Business spaces that work",
      desc: "In addition to residential design, Residential Designs works on select small commercial projects throughout South Mississippi. These typically include offices, small retail buildings, and other projects that benefit from efficient layouts and clear construction documentation. As with residential work, the goal is to produce plans that are practical for contractors and straightforward for permitting.",
      img: "/images/plan-commercial.jpg",
      alt: "Small commercial office building exterior",
    },
  ];

  return (
    <PageLayout>
      <SEOHead
        title="Home Design Services | Custom Plans, Modifications & More | Residential Designs"
        description="Residential Designs offers custom home design, stock house plans, plan modifications, construction documents, and small commercial design across Hattiesburg and South Mississippi."
      />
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
                      {service.id === "stock" ? (
                        <a href="https://houseplangallery.com/collections/best-sellers" target="_blank" rel="noopener noreferrer">
                          <Button variant="outline">View Our Stock Plans</Button>
                        </a>
                      ) : (
                        <Link href="/contact">
                          <Button variant="outline">Discuss This Service</Button>
                        </Link>
                      )}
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
              Good construction documents make the entire building process smoother. Residential Designs produces detailed, organized plan sets that help contractors understand exactly how the home should be built. Clear plans reduce confusion, limit costly mistakes, and help keep the project moving forward — prepared with local building practices and permitting requirements in mind.
            </p>
            <Link href="/contact" className="inline-flex items-center justify-center rounded-lg border-2 border-white text-white font-semibold px-8 py-3 text-base hover:bg-white hover:text-primary transition-all duration-300">
              Contact Us Today
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageLayout>
  );
}
