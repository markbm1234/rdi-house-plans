import { Link } from "wouter";
import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { SEOHead } from "@/components/SEOHead";
import { CheckCircle2, ArrowRight, HomeIcon, PenTool, Crown, DraftingCompass, Send, CheckCircle, MapPin, ChevronDown } from "lucide-react";

const PROFESSIONAL_SERVICE_SCHEMA = {
  "@type": "ProfessionalService",
  "name": "Residential Designs",
  "description": "Custom home design and stock house plans by Stephen Mathis, CPBD, serving Hattiesburg and South Mississippi for over 35 years.",
  "url": "https://www.residentialdesigns.com",
  "telephone": "+16012644403",
  "email": "stephen@residentialdesigns.com",
  "logo": "https://www.residentialdesigns.com/images/rdi-logo.png",
  "image": "https://www.residentialdesigns.com/images/hpg-2402n.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "6659 Hwy 98 West",
    "addressLocality": "Hattiesburg",
    "addressRegion": "MS",
    "postalCode": "39402",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 31.3271,
    "longitude": -89.2903
  },
  "areaServed": [
    "Hattiesburg, MS", "Petal, MS", "Oak Grove, MS", "Sumrall, MS",
    "Columbia, MS", "Purvis, MS", "Laurel, MS", "South Mississippi"
  ],
  "openingHours": "Mo-Fr 08:00-17:00",
  "priceRange": "$$"
};

const ORGANIZATION_SCHEMA = {
  "@type": "Organization",
  "name": "Residential Designs",
  "url": "https://www.residentialdesigns.com",
  "logo": "https://www.residentialdesigns.com/images/rdi-logo.png",
  "founder": {
    "@type": "Person",
    "name": "Stephen Mathis"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+16012644403",
    "contactType": "customer service"
  }
};

const WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "name": "Residential Designs",
  "url": "https://www.residentialdesigns.com"
};

const PERSON_SCHEMA = {
  "@type": "Person",
  "name": "Stephen Mathis",
  "jobTitle": "Certified Professional Building Designer",
  "worksFor": { "@type": "Organization", "name": "Residential Designs" },
  "description": "Custom home designer with 35+ years of experience serving Hattiesburg and South Mississippi.",
  "knowsAbout": ["custom home design", "stock house plans", "plan modifications", "residential design", "small commercial design"]
};

const FAQ_SCHEMA = {
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Do you design custom homes in Hattiesburg and South Mississippi?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. Residential Designs serves homeowners and builders in Hattiesburg, Petal, Oak Grove, Sumrall, Purvis, Columbia, and communities throughout South Mississippi. Stephen Mathis, CPBD has been designing custom homes in this region for over 35 years." }
    },
    {
      "@type": "Question",
      "name": "Can you modify an existing house plan?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. Plan modifications are one of the most common services at Residential Designs. Stephen regularly adjusts room layouts, square footage, rooflines, garage placement, and more to make an existing plan fit your specific lot and needs." }
    },
    {
      "@type": "Question",
      "name": "Do you offer stock house plans?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. Residential Designs offers a selection of stock house plans that can be used as-is or modified to better fit your property, family needs, or budget. Browse available plans on our Plans page." }
    },
    {
      "@type": "Question",
      "name": "Do you work with local builders during the design process?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. Stephen designs plans with local builders in mind. Construction documents are organized, detailed, and prepared to work smoothly with South Mississippi building practices and permitting requirements." }
    }
  ]
};

const HOME_FAQS = [
  { q: "Do you design custom homes in Hattiesburg and South Mississippi?", a: "Yes. Residential Designs serves homeowners and builders in Hattiesburg, Petal, Oak Grove, Sumrall, Purvis, Columbia, and communities throughout South Mississippi. Stephen Mathis, CPBD has been designing custom homes in this region for over 35 years." },
  { q: "Can you modify an existing house plan?", a: "Yes. Plan modifications are one of the most common services at Residential Designs. Stephen regularly adjusts room layouts, square footage, rooflines, garage placement, and more to make an existing plan fit your specific lot and needs." },
  { q: "Do you offer stock house plans?", a: "Yes. Residential Designs offers a selection of stock house plans that can be used as-is or modified to better fit your property, family needs, or budget. Browse available plans on our Plans page." },
  { q: "Do you work with local builders during the design process?", a: "Yes. Stephen designs plans with local builders in mind. Construction documents are organized, detailed, and prepared to work smoothly with South Mississippi building practices and permitting requirements." },
];

const HOME_SCHEMAS = [PROFESSIONAL_SERVICE_SCHEMA, ORGANIZATION_SCHEMA, WEBSITE_SCHEMA, PERSON_SCHEMA, FAQ_SCHEMA];

export default function Home() {
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", phone: "", email: "", vision: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          phone: formData.phone,
          message: formData.vision,
          projectType: "New Home",
          source: "hero-form",
        }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please call us directly at 601-264-4403.");
      }
    } catch {
      setError("Something went wrong. Please call us directly at 601-264-4403.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageLayout>
      <SEOHead
        title="Custom Home Designer in Hattiesburg, MS | Residential Designs"
        description="Stephen Mathis, CPBD provides custom home design, stock house plans, and plan modifications for homeowners and builders in Hattiesburg and South Mississippi."
        canonical="https://www.residentialdesigns.com/"
        schemas={HOME_SCHEMAS}
      />
      {/* HERO SECTION */}
      <section className="relative flex items-center overflow-hidden bg-foreground">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hpg-2402n.jpg" 
            alt="Custom farmhouse-style home designed by Residential Designs in Hattiesburg, MS"
            className="w-full h-full object-cover opacity-50"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 lg:pt-28 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* LEFT — Headline & Copy */}
            <div>
              <FadeIn delay={0.1} direction="up">
                <span className="inline-block py-1 px-3 rounded-full bg-primary/30 backdrop-blur-md border border-primary/40 text-white font-sans text-xs font-bold tracking-widest uppercase mb-4">
                  Custom Home Design in Hattiesburg & South Mississippi
                </span>
              </FadeIn>
              <FadeIn delay={0.25} direction="up">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4 leading-tight">
                  Thoughtful Home Design for the Way South Mississippi Lives
                </h1>
              </FadeIn>
              <FadeIn delay={0.4} direction="up">
                <p className="text-base md:text-lg text-white/85 mb-3 font-sans leading-relaxed max-w-xl">
                  Residential Designs works with families, property owners, and builders across Hattiesburg and South Mississippi to create practical homes that fit your lot, your budget, and the way you actually live.
                </p>
                <p className="text-sm md:text-base text-white/70 mb-5 font-sans leading-relaxed max-w-xl">
                  With more than 35 years of experience, Stephen Mathis, CPBD designs custom homes and stock plans that are both attractive and buildable. Our plans are created to work smoothly with local builders, permitting offices, and real-world construction.
                </p>
              </FadeIn>
              <FadeIn delay={0.55} direction="up">
                <div className="flex flex-wrap gap-4 text-sm text-white/70 font-sans">
                  {["35+ Years of Experience", "Certified Professional Building Designer"].map(t => (
                    <span key={t} className="flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4 text-accent shrink-0" /> {t}
                    </span>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* RIGHT — Contact Form */}
            <FadeIn delay={0.3} direction="left">
              <div className="bg-[#F3F1EC] border border-[#E0DDD6] rounded-2xl p-5 md:p-6 shadow-2xl">
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-primary/15 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-gray-800 mb-2">Thank You!</h3>
                    <p className="text-gray-600 font-sans">Stephen will be in touch with you shortly. We look forward to hearing about your project.</p>
                    <p className="text-gray-500 text-sm mt-4 font-sans">Or call us now: <a href="tel:6012644403" className="text-primary font-semibold hover:underline">601-264-4403</a></p>
                  </div>
                ) : (
                  <>
                    <div className="mb-4">
                      <h2 className="text-xl font-display font-bold text-gray-800 mb-0.5">Get Started Today</h2>
                      <p className="text-gray-500 text-sm font-sans">Tell us about your project — no obligation.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5 font-sans">First Name</label>
                          <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            required
                            placeholder="James"
                            className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-gray-800 placeholder-gray-400 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5 font-sans">Last Name</label>
                          <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            required
                            placeholder="Smith"
                            className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-gray-800 placeholder-gray-400 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5 font-sans">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(601) 555-0123"
                          className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-gray-800 placeholder-gray-400 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5 font-sans">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="james@example.com"
                          className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-gray-800 placeholder-gray-400 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5 font-sans">What Are You Looking For in Your New Home?</label>
                        <textarea
                          name="vision"
                          value={formData.vision}
                          onChange={handleChange}
                          rows={2}
                          placeholder="Tell us about your dream home — style, size, must-haves, location..."
                          className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-gray-800 placeholder-gray-400 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all resize-none"
                        />
                      </div>

                      {error && <p className="text-red-600 text-sm font-sans">{error}</p>}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-60 text-white font-bold py-3 px-6 rounded-lg text-sm uppercase tracking-wider font-sans transition-all shadow-lg hover:shadow-primary/30 hover:shadow-xl"
                      >
                        {submitting ? "Sending..." : (<><Send className="w-4 h-4" /> Let's Talk About Your Home</>)}
                      </button>

                      <p className="text-gray-500 text-xs text-center font-sans">
                        Or call us directly: <a href="tel:6012644403" className="text-gray-700 hover:text-primary transition-colors font-semibold">601-264-4403</a>
                      </p>
                    </form>
                  </>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="bg-primary py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-primary-foreground/20">
            <div className="flex flex-col items-center justify-center p-2">
              <span className="text-3xl font-display font-bold text-accent mb-1">35+</span>
              <span className="text-sm text-primary-foreground font-medium uppercase tracking-wider">Years Experience</span>
            </div>
            <div className="flex flex-col items-center justify-center p-2">
              <span className="text-xl md:text-2xl font-display font-bold text-accent mb-1">CPBD</span>
              <span className="text-sm text-primary-foreground font-medium uppercase tracking-wider">Certified Designer</span>
            </div>
            <div className="flex flex-col items-center justify-center p-2">
              <span className="text-xl md:text-2xl font-display font-bold text-accent mb-1">Custom & Stock</span>
              <span className="text-sm text-primary-foreground font-medium uppercase tracking-wider">House Plans</span>
            </div>
            <div className="flex flex-col items-center justify-center p-2">
              <span className="text-xl md:text-2xl font-display font-bold text-accent mb-1">South MS</span>
              <span className="text-sm text-primary-foreground font-medium uppercase tracking-wider">Local Expertise</span>
            </div>
          </div>
        </div>
      </section>

      {/* CREDENTIALS STRIP */}
      <section className="py-10 bg-background border-b border-border/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center">
            <p className="text-xs font-sans font-bold tracking-[0.2em] uppercase text-muted-foreground mb-6">Certified &amp; Proud Member</p>
            <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
              <img src="/images/logo-cpbd.png" alt="Certified Professional Building Designer" className="h-[136px] md:h-[163px] w-auto object-contain" />
              <img src="/images/logo-aibd.png" alt="American Institute of Building Design" className="h-[109px] md:h-[136px] w-auto object-contain" />
              <img src="/images/logo-nahb.png" alt="National Association of Home Builders" className="h-[95px] md:h-[109px] w-auto object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-24 bg-background relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/50 rounded-l-[100px] hidden lg:block -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div className="relative">
                <div className="absolute -inset-4 bg-accent/10 rounded-2xl transform -rotate-3 -z-10" />
                {/* architect drafting desk plans */}
                <img 
                  src="/images/stephen-drafting.jpg" 
                  alt="Stephen Mathis drafting plans" 
                  className="rounded-2xl shadow-2xl object-cover h-[500px] w-full"
                />
              </div>
            </FadeIn>
            <FadeIn direction="left">
              <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">About The Designer</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">Local Experience That Makes the Design Process Easier</h3>
              <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                For more than three decades, Stephen Mathis has helped families across South Mississippi turn ideas into clear, buildable home plans.
              </p>
              <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                At Residential Designs, you work directly with Stephen throughout the design process. That means your project benefits from decades of experience designing homes that work with local building practices, local permitting requirements, and the way families actually live in this region.
              </p>
              <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                Many clients come in with sketches, inspiration photos, or a rough idea of what they want. Others start with one of our stock plans and modify it to better fit their lot or lifestyle. Either way, the goal is the same: create plans that are attractive, practical to build, and ready for the next step with your builder.
              </p>
              <p className="text-sm text-muted-foreground mb-8 italic">
                Serving Hattiesburg, Petal, Oak Grove, Sumrall, Columbia, Purvis, and communities across South Mississippi.
              </p>
              <Link href="/about">
                <Button variant="outline" className="group">
                  Meet Stephen <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeIn>
              <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Our Services</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">Everything You Need to Move from Idea to Construction Plans</h3>
              <p className="text-muted-foreground text-lg">From early concepts to final construction drawings, Residential Designs provides the services needed to turn your ideas into clear, builder-ready plans. Some clients come in knowing exactly what they want. Others start with a stock plan and adapt it to better fit their land or family needs.</p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Custom Home Design", desc: "One-of-a-kind homes tailored to your family, lot, and lifestyle.", icon: PenTool },
              { title: "Stock House Plans", desc: "Beautiful, functional pre-designed plans that save time and money.", icon: HomeIcon },
              { title: "Plan Modifications", desc: "Adjust any existing plan to better fit your specific needs.", icon: Crown },
              { title: "Small Commercial", desc: "Design for select small commercial projects in South MS.", icon: DraftingCompass },
              { title: "Construction Plans", desc: "Practical, buildable documents ready for permitting and builders.", icon: CheckCircle2 },
              { title: "Site Planning", desc: "We help evaluate your lot, layout options, and how the home should sit on the property for the best function, views, and buildability.", icon: MapPin },
            ].map((service, i) => (
              <FadeIn key={i} delay={i * 0.1} direction="up">
                <div className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 hover-lift h-full flex flex-col">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-display font-bold mb-3">{service.title}</h4>
                  <p className="text-muted-foreground flex-grow">{service.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link href="/services">
              <Button>View Service Details</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PLANS */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <FadeIn>
              <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Portfolio</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground">Featured Home Plans</h3>
            </FadeIn>
            <FadeIn delay={0.2}>
              <Link href="/plans">
                <Button variant="ghost" className="group">
                  View All Plans <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { planId: "HPG-2402N", name: "The Windlass Grove", spec: "2,402 sq ft • 4 Bed • 3.5 Bath", image: "/images/hpg-2402n.jpg" },
              { planId: "HPG-1020B", name: "The Hillside Creek",  spec: "1,020 sq ft • 2 Bed • 2 Bath",   image: "/images/hpg-1020b.jpg" },
              { planId: "HPG-2755N", name: "The Bramblewick",     spec: "2,755 sq ft • 4 Bed • 3.5 Bath", image: "/images/hpg-2755n.jpg" },
            ].map((plan, i) => (
              <FadeIn key={plan.planId} delay={(i + 1) * 0.1} direction="up">
                <Link href="/plans">
                  <div className="group cursor-pointer">
                    <div className="overflow-hidden rounded-2xl mb-4 relative aspect-[4/3]">
                      <img
                        src={plan.image}
                        alt={`${plan.name} Plan`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider">
                        {plan.planId}
                      </div>
                    </div>
                    <h4 className="text-2xl font-display font-bold mb-2 group-hover:text-primary transition-colors">{plan.name}</h4>
                    <p className="text-muted-foreground">{plan.spec}</p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Soft glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl pointer-events-none"></div>
        {/* Architectural blueprint pattern */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="testimonials-arch" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              {/* Blueprint grid */}
              <path d="M 120 0 L 0 0 0 120" fill="none" stroke="white" strokeWidth="0.6"/>
              <line x1="60" y1="0" x2="60" y2="120" stroke="white" strokeWidth="0.25" strokeDasharray="3 5"/>
              <line x1="0" y1="60" x2="120" y2="60" stroke="white" strokeWidth="0.25" strokeDasharray="3 5"/>
              {/* Floor plan room layout (top-left quadrant) */}
              <rect x="8" y="8" width="44" height="44" fill="none" stroke="white" strokeWidth="0.6"/>
              <line x1="8" y1="30" x2="52" y2="30" stroke="white" strokeWidth="0.35"/>
              <line x1="28" y1="8" x2="28" y2="52" stroke="white" strokeWidth="0.35"/>
              {/* Door swing */}
              <path d="M 8 44 A 8 8 0 0 0 16 52" fill="none" stroke="white" strokeWidth="0.35"/>
              <line x1="8" y1="44" x2="16" y2="44" stroke="white" strokeWidth="0.35"/>
              {/* Dimension ticks */}
              <line x1="8" y1="56" x2="52" y2="56" stroke="white" strokeWidth="0.3"/>
              <line x1="8" y1="53" x2="8" y2="59" stroke="white" strokeWidth="0.3"/>
              <line x1="52" y1="53" x2="52" y2="59" stroke="white" strokeWidth="0.3"/>
              {/* House elevation (bottom-right quadrant) */}
              <polyline points="75,108 75,80 108,80 108,108" fill="none" stroke="white" strokeWidth="0.6"/>
              <polyline points="70,80 91,65 112,80" fill="none" stroke="white" strokeWidth="0.6"/>
              {/* Window */}
              <rect x="80" y="87" width="10" height="10" fill="none" stroke="white" strokeWidth="0.4"/>
              <line x1="85" y1="87" x2="85" y2="97" stroke="white" strokeWidth="0.3"/>
              <line x1="80" y1="92" x2="90" y2="92" stroke="white" strokeWidth="0.3"/>
              {/* Door */}
              <rect x="96" y="93" width="8" height="15" fill="none" stroke="white" strokeWidth="0.4"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#testimonials-arch)"/>
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="text-accent font-bold tracking-widest uppercase text-sm mb-3">Client Stories</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-white">What Our Clients Say</h3>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "Stephen took our jumbled ideas and turned them into a home we absolutely love. His experience shows in every detail — from the layout to the little things we never would have thought of.",
                author: "Mark & Jennifer T.",
                location: "Hattiesburg, MS"
              },
              {
                text: "We started with a stock plan and Stephen modified it to fit our lot and the way we live. What could have been stressful was actually enjoyable. We'd recommend him to anyone.",
                author: "David & Lisa C.",
                location: "Petal, MS"
              },
              {
                text: "As someone building their first custom home, I was nervous. Stephen walked us through every step with patience and expertise. The finished plans were beautiful and our builder had zero complaints.",
                author: "Sarah M.",
                location: "Hattiesburg, MS"
              }
            ].map((testimonial, i) => (
              <FadeIn key={i} delay={i * 0.15} direction="up">
                <div className="bg-primary-foreground/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 h-full flex flex-col relative">
                  <div className="text-accent text-6xl font-display absolute top-4 left-6 opacity-30">"</div>
                  <p className="text-lg mb-8 relative z-10 font-sans leading-relaxed italic flex-grow">
                    {testimonial.text}
                  </p>
                  <div>
                    <p className="font-bold text-white">{testimonial.author}</p>
                    <p className="text-white/60 text-sm">{testimonial.location}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-secondary border-y border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2 text-center">Common Questions</h2>
            <p className="text-muted-foreground text-center mb-8">About custom home design in Hattiesburg and South Mississippi.</p>
            <div className="space-y-3">
              {HOME_FAQS.map((faq, i) => (
                <div key={i} className="border border-border rounded-xl overflow-hidden bg-card">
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

      {/* CTA */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">Ready to Start Your Project?</h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Whether you have land purchased and a scrapbook of ideas, or you're just starting to think about building, we'd love to hear from you.
            </p>
            <Link href="/contact">
              <Button size="lg" className="text-lg px-10 h-16 shadow-xl shadow-primary/20">
                Let's Talk About Your Project
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageLayout>
  );
}
