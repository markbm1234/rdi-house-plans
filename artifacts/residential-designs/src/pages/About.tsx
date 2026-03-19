import { PageLayout } from "@/components/layout/PageLayout";
import { FadeIn } from "@/components/ui/FadeIn";
import { SEOHead } from "@/components/SEOHead";
import { Link } from "wouter";
import { Award, Heart, Lightbulb, MapPin, Ruler, MessageCircle } from "lucide-react";

const PERSON_SCHEMA = {
  "@type": "Person",
  "name": "Stephen Mathis",
  "jobTitle": "Certified Professional Building Designer",
  "worksFor": {
    "@type": "Organization",
    "name": "Residential Designs",
    "url": "https://www.residentialdesigns.com"
  },
  "description": "Custom home designer with 35+ years of experience serving Hattiesburg and South Mississippi.",
  "image": "https://www.residentialdesigns.com/images/about-stephen.jpg",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Hattiesburg",
    "addressRegion": "MS",
    "addressCountry": "US"
  },
  "knowsAbout": [
    "custom home design",
    "stock house plans",
    "plan modifications",
    "residential design",
    "small commercial design"
  ]
};

const ABOUT_PAGE_SCHEMA = {
  "@type": "AboutPage",
  "name": "About Stephen Mathis, CPBD | Hattiesburg Home Designer",
  "url": "https://www.residentialdesigns.com/about",
  "description": "Learn about Stephen Mathis, CPBD, and Residential Designs. With 35+ years of experience, he designs practical, builder-friendly homes across South Mississippi.",
  "mainEntity": PERSON_SCHEMA
};

const SCHEMAS = [PERSON_SCHEMA, ABOUT_PAGE_SCHEMA];

export default function About() {
  return (
    <PageLayout>
      <SEOHead
        title="About Stephen Mathis, CPBD | Hattiesburg Home Designer"
        description="Learn about Stephen Mathis, CPBD, and Residential Designs. With 35+ years of experience, he designs practical, builder-friendly homes across South Mississippi."
        canonical="https://www.residentialdesigns.com/about"
        schemas={SCHEMAS}
      />
      {/* Header */}
      <section className="bg-secondary py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-6">About Residential Designs</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Designing homes for families in South Mississippi for over 35 years with practicality, creativity, and care.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5">
              <FadeIn direction="right">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/10 rounded-2xl transform translate-x-4 translate-y-4 -z-10" />
                  <img 
                    src="/images/about-stephen.jpg" 
                    alt="Stephen Mathis, CPBD, reviewing residential construction plans at Residential Designs in Hattiesburg, MS"
                    width={600}
                    height={600}
                    loading="lazy"
                    className="rounded-2xl shadow-xl w-full h-[600px] object-cover"
                  />
                </div>
              </FadeIn>
            </div>
            <div className="lg:col-span-7">
              <FadeIn direction="left">
                <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Meet The Designer</h2>
                <h3 className="text-4xl font-display font-bold text-foreground mb-6">Stephen Mathis, CPBD</h3>
                
                <div className="space-y-6 text-lg text-muted-foreground font-sans leading-relaxed">
                  <p>
                    For over 35 years, Stephen Mathis has been helping families across South Mississippi turn their dreams into reality. As the founder of Residential Designs, Stephen brings a wealth of practical knowledge and a deep understanding of regional architecture to every project.
                  </p>
                  <p>
                    Stephen is a <strong className="text-foreground">Certified Professional Building Designer (CPBD)</strong>, a credential that reflects his commitment to the highest standards of the profession. This isn't just about drawing floor plans; it's about understanding structure, flow, building codes, and how a family actually lives in a space.
                  </p>
                  <p>
                    "A good home design shouldn't just look beautiful on paper," Stephen says. "It has to be buildable, it has to respect the budget, and most importantly, it has to feel like home the moment you walk through the door."
                  </p>
                  <p>
                    Based in Hattiesburg, MS, Stephen has designed thousands of custom homes, modified countless stock plans, and helped families navigate the often overwhelming process of building a house. His approach is rooted in listening, advising, and delivering quality construction documents that builders trust.
                  </p>
                  <p className="text-base">
                    Stephen regularly works with homeowners and builders in Hattiesburg, Petal, Oak Grove, Sumrall, Purvis, Columbia, and across South Mississippi. Whether you need <Link href="/services" className="text-primary font-semibold hover:underline">custom home design services</Link> or a <Link href="/plans" className="text-primary font-semibold hover:underline">stock house plan</Link>, he's ready to help.
                  </p>
                </div>

                <div className="mt-10 pt-8 border-t border-border">
                  <p className="text-xs font-sans font-bold tracking-[0.2em] uppercase text-muted-foreground mb-5">Credentials &amp; Memberships</p>
                  <div className="flex flex-wrap items-center gap-8">
                    <img src="/images/logo-cpbd.png" alt="Certified Professional Building Designer (CPBD) credential" className="h-[136px] w-auto object-contain" loading="lazy" />
                    <img src="/images/logo-aibd.png" alt="American Institute of Building Design (AIBD) member" className="h-[109px] w-auto object-contain" loading="lazy" />
                    <img src="/images/logo-nahb.png" alt="National Association of Home Builders (NAHB) member" className="h-[95px] w-auto object-contain" loading="lazy" />
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* What Builders Appreciate */}
      <section className="py-16 bg-secondary border-y border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8 text-center">What Builders Appreciate</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Clear Construction Documents", desc: "Plan sets are organized, thorough, and easy for contractors to follow — reducing confusion and change orders in the field." },
                { title: "Practical Layouts", desc: "Designs are grounded in how homes are actually built. Structural logic and buildability are considered at every stage." },
                { title: "Prepared for Permitting", desc: "Plans are prepared with local permitting requirements and South Mississippi building practices in mind." },
              ].map((item, i) => (
                <div key={i} className="bg-card p-6 rounded-xl border border-border shadow-sm">
                  <h3 className="font-display font-bold text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Our Core Values</h2>
              <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
                The principles that guide every sketch, every plan, and every client interaction.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { icon: Award, title: "Experience", desc: "35+ years means we've seen it all. We anticipate problems before they happen and know what works in real-world construction." },
              { icon: Heart, title: "Personal Service", desc: "You work directly with Stephen. No handing off your project to junior staff. Your vision gets his full, undivided attention." },
              { icon: Lightbulb, title: "Practical Creativity", desc: "We design beautiful spaces that are actually buildable and cost-effective. Creativity grounded in reality." },
              { icon: MapPin, title: "Regional Understanding", desc: "We know South Mississippi — the climate, the soil, the styles, and what local builders expect to see on a plan." },
              { icon: Ruler, title: "Quality Plans", desc: "Our construction documents are thorough and precise. Clear plans mean fewer questions, fewer mistakes, and a smoother build." },
              { icon: MessageCircle, title: "Clear Communication", desc: "Home design should never feel confusing or overwhelming. We explain ideas clearly, listen carefully, and make sure you understand every step of the design process." },
            ].map((value, i) => (
              <FadeIn key={i} delay={i * 0.1} direction="up">
                <div className="bg-primary-foreground/5 p-8 rounded-2xl border border-white/10 hover:bg-primary-foreground/10 transition-colors h-full">
                  <value.icon className="w-10 h-10 text-accent mb-6" />
                  <h3 className="text-xl font-display font-bold mb-3">{value.title}</h3>
                  <p className="text-white/90 leading-relaxed">{value.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background text-center">
        <div className="max-w-2xl mx-auto px-4">
          <FadeIn>
            <p className="text-lg text-muted-foreground mb-6">
              Ready to work with a local home designer who knows South Mississippi?
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/services" className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground font-semibold px-6 py-3 hover:bg-primary/90 transition-all duration-300">
                Our Services
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-lg border-2 border-primary text-primary font-semibold px-6 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                Contact Stephen
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageLayout>
  );
}
