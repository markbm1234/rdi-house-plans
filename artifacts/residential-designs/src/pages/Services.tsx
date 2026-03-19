import { PageLayout } from "@/components/layout/PageLayout";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { SEOHead } from "@/components/SEOHead";
import { Link } from "wouter";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const SERVICE_LIST_SCHEMA = {
  "@type": "ItemList",
  "name": "Home Design Services — Residential Designs",
  "url": "https://www.residentialdesigns.com/services",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "item": {
        "@type": "Service",
        "name": "Custom Home Design",
        "provider": { "@type": "Organization", "name": "Residential Designs" },
        "areaServed": "South Mississippi",
        "description": "One-of-a-kind home plans developed from scratch to match your property, lifestyle, and budget."
      }
    },
    {
      "@type": "ListItem",
      "position": 2,
      "item": {
        "@type": "Service",
        "name": "Stock House Plans",
        "provider": { "@type": "Organization", "name": "Residential Designs" },
        "areaServed": "South Mississippi",
        "description": "Pre-designed house plans that provide a practical, cost-effective starting point."
      }
    },
    {
      "@type": "ListItem",
      "position": 3,
      "item": {
        "@type": "Service",
        "name": "House Plan Modifications",
        "provider": { "@type": "Organization", "name": "Residential Designs" },
        "areaServed": "South Mississippi",
        "description": "Adjustments to existing plans including room layouts, square footage, rooflines, and lot adaptation."
      }
    },
    {
      "@type": "ListItem",
      "position": 4,
      "item": {
        "@type": "Service",
        "name": "Construction Plans",
        "provider": { "@type": "Organization", "name": "Residential Designs" },
        "areaServed": "South Mississippi",
        "description": "Detailed, builder-ready construction documents prepared for permitting and jobsite use."
      }
    },
    {
      "@type": "ListItem",
      "position": 5,
      "item": {
        "@type": "Service",
        "name": "Small Commercial Design",
        "provider": { "@type": "Organization", "name": "Residential Designs" },
        "areaServed": "South Mississippi",
        "description": "Select small commercial projects including offices and retail buildings across South Mississippi."
      }
    }
  ]
};

const FAQ_SCHEMA = {
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the difference between a custom home design and a stock plan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A custom home design starts from scratch and is tailored entirely to your lot, lifestyle, and budget. A stock house plan is a pre-designed plan that can be used as-is or modified to better fit your needs — often a faster and more affordable starting point."
      }
    },
    {
      "@type": "Question",
      "name": "Can you modify a plan I already have?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Stephen regularly works with homeowners and builders to modify existing house plans — adjusting layouts, square footage, rooflines, garage placement, and more. If you have a plan you like but it doesn't quite fit, modifications can often solve the problem."
      }
    },
    {
      "@type": "Question",
      "name": "Are your construction plans ready for builders and permitting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Residential Designs produces detailed construction documents that are organized and ready for both contractor use and local permitting. Plans are prepared with South Mississippi building practices and code requirements in mind."
      }
    },
    {
      "@type": "Question",
      "name": "Do you design small commercial buildings?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, on a select basis. Residential Designs works on small commercial projects throughout South Mississippi, including offices, small retail buildings, and similar structures that benefit from clear construction documentation."
      }
    }
  ]
};

const FAQS = [
  {
    q: "What is the difference between a custom home design and a stock plan?",
    a: "A custom home design starts from scratch and is tailored entirely to your lot, lifestyle, and budget. A stock house plan is a pre-designed plan that can be used as-is or modified to better fit your needs — often a faster and more affordable starting point."
  },
  {
    q: "Can you modify a plan I already have?",
    a: "Yes. Stephen regularly works with homeowners and builders to modify existing house plans — adjusting layouts, square footage, rooflines, garage placement, and more. If you have a plan you like but it doesn't quite fit, modifications can often solve the problem."
  },
  {
    q: "Are your construction plans ready for builders and permitting?",
    a: "Yes. Residential Designs produces detailed construction documents that are organized and ready for both contractor use and local permitting. Plans are prepared with South Mississippi building practices and code requirements in mind."
  },
  {
    q: "Do you design small commercial buildings?",
    a: "Yes, on a select basis. Residential Designs works on small commercial projects throughout South Mississippi, including offices, small retail buildings, and similar structures that benefit from clear construction documentation."
  }
];

export default function Services() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const services = [
    {
      id: "custom",
      title: "Custom Home Design",
      subtitle: "Start with a blank canvas",
      desc: "Every custom home begins with understanding how you want to live in the space. Stephen works with you to develop a layout that fits your property, your family's lifestyle, and your long-term needs. Floor plans are refined through conversation, sketches, and revisions until the design works both functionally and structurally. The result is a one-of-a-kind home plan that your builder can confidently take into construction.",
      img: "/images/service-custom.jpg",
      alt: "Open-concept custom home interior designed for a South Mississippi family",
    },
    {
      id: "stock",
      title: "Stock House Plans",
      subtitle: "Proven designs, ready to go",
      desc: "Stock house plans provide a strong starting point for many homeowners. Residential Designs offers a growing library of pre-designed plans that combine practical layouts with proven design features. These plans can save time while still delivering homes that feel thoughtful and well proportioned. Many clients choose a stock plan and then modify it to better fit their lot, family needs, or architectural style.",
      img: "/images/service-stock.jpg",
      alt: "Stock house plan floor plan blueprints for South Mississippi homes",
    },
    {
      id: "modifications",
      title: "House Plan Modifications",
      subtitle: "Make it yours",
      desc: "If you've found a plan you like but it doesn't quite fit your needs, modifications can often solve the problem. Stephen regularly works with homeowners and builders to adjust existing plans — changing room layouts, adding square footage, adjusting rooflines, or adapting the design for a specific lot. This approach allows you to keep the foundation of a design you like while tailoring it to your project.",
      img: "/images/about-drafting.jpg",
      alt: "Stephen Mathis working on residential house plan modifications at drafting table",
    },
    {
      id: "commercial",
      title: "Small Commercial Design",
      subtitle: "Business spaces that work",
      desc: "In addition to residential design, Residential Designs works on select small commercial projects throughout South Mississippi. These typically include offices, small retail buildings, and other projects that benefit from efficient layouts and clear construction documentation. As with residential work, the goal is to produce plans that are practical for contractors and straightforward for permitting.",
      img: "/images/plan-commercial.jpg",
      alt: "Small commercial office building designed in South Mississippi",
    },
  ];

  return (
    <PageLayout>
      <SEOHead
        title="Custom Home Design Services in Hattiesburg, MS"
        description="Residential Designs offers custom home design, stock plans, plan modifications, construction plans, and select small commercial design in South Mississippi."
        canonical="https://www.residentialdesigns.com/services"
        schemas={[SERVICE_LIST_SCHEMA, FAQ_SCHEMA]}
      />
      <section className="bg-secondary py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-6">Our Services</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Residential Designs provides <Link href="/services#custom" className="text-primary font-semibold hover:underline">custom home design</Link> and related residential planning services for clients in Hattiesburg and South Mississippi — from first concept through final construction documents.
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
                <div key={service.id} id={service.id} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                  <div className={`order-2 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <FadeIn direction={isEven ? "left" : "right"}>
                      <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">{service.subtitle}</h2>
                      <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">{service.title}</h3>
                      <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                        {service.desc}
                      </p>
                      {service.id === "stock" ? (
                        <div className="flex flex-wrap gap-3">
                          <a href="https://houseplangallery.com/collections/best-sellers" target="_blank" rel="noopener noreferrer">
                            <Button variant="outline">View Our Stock Plans</Button>
                          </a>
                          <Link href="/contact">
                            <Button variant="ghost">Ask About Modifications</Button>
                          </Link>
                        </div>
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
                          loading="lazy"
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

      {/* Which service is right for you? */}
      <section className="py-20 bg-secondary border-y border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-10 text-center">Which Service Is Right for You?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Start with a Custom Design",
                  desc: "You have a specific lot, a vision, and want something built entirely to your family's needs.",
                  cta: "Talk to Stephen",
                  href: "/contact"
                },
                {
                  title: "Start with a Stock Plan",
                  desc: "You want a proven layout at a lower cost, with the option to make it your own.",
                  cta: "Browse Plans",
                  href: "/plans"
                },
                {
                  title: "Modify an Existing Plan",
                  desc: "You've found a plan you like but it needs adjustments for your lot, family, or budget.",
                  cta: "Ask About Modifications",
                  href: "/contact"
                }
              ].map((card, i) => (
                <div key={i} className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col">
                  <h3 className="font-display font-bold text-lg text-foreground mb-3">{card.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-grow">{card.desc}</p>
                  <Link href={card.href} className="text-primary font-semibold text-sm hover:underline">
                    {card.cta} →
                  </Link>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8 text-center">Common Questions</h2>
            <div className="space-y-3">
              {FAQS.map((faq, i) => (
                <div key={i} className="border border-border rounded-xl overflow-hidden">
                  <button
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-foreground hover:bg-secondary transition-colors"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-5 pt-1 text-muted-foreground leading-relaxed border-t border-border bg-secondary/30">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </FadeIn>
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
