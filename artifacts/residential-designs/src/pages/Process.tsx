import { PageLayout } from "@/components/layout/PageLayout";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { SEOHead } from "@/components/SEOHead";
import { Link } from "wouter";
import { CheckCircle2 } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Initial Consultation",
    desc: "We begin with a conversation about your project — your lot, your budget, your priorities, and how you want the home to function. Many clients bring sketches, photos, or examples of homes they like.",
  },
  {
    num: "02",
    title: "Layout Development",
    desc: "Initial floor plan concepts are developed based on your needs and the characteristics of your property. This stage focuses on room relationships, circulation, and overall layout.",
  },
  {
    num: "03",
    title: "Refinement",
    desc: "Through revisions and feedback, the design is adjusted until the layout, exterior appearance, and overall structure work together.",
  },
  {
    num: "04",
    title: "Construction Documents",
    desc: "Once the design is finalized, the plan set is prepared for permitting and construction. These documents provide builders with the information needed to move forward with confidence.",
  },
];

const WEBPAGE_SCHEMA = {
  "@type": "WebPage",
  "name": "Home Design Process | Residential Designs | Hattiesburg, MS",
  "url": "https://www.residentialdesigns.com/process",
  "description": "See how Residential Designs guides clients from consultation to final construction plans for custom homes and stock plan modifications in South Mississippi.",
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.residentialdesigns.com/" },
      { "@type": "ListItem", "position": 2, "name": "Process", "item": "https://www.residentialdesigns.com/process" }
    ]
  }
};

const BREADCRUMB_SCHEMA = {
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.residentialdesigns.com/" },
    { "@type": "ListItem", "position": 2, "name": "Process", "item": "https://www.residentialdesigns.com/process" }
  ]
};

export default function Process() {
  return (
    <PageLayout>
      <SEOHead
        title="Home Design Process | Residential Designs | Hattiesburg, MS"
        description="See how Residential Designs guides clients from consultation to final construction plans for custom homes and stock plan modifications in South Mississippi."
        canonical="https://www.residentialdesigns.com/process"
        schemas={[WEBPAGE_SCHEMA, BREADCRUMB_SCHEMA]}
      />
      <section className="bg-foreground py-24 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10 mix-blend-overlay"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/blueprint-texture.png)`, backgroundSize: 'cover' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">Our Home Design Process</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Designing a home doesn't have to be complicated. Residential Designs follows a step-by-step process that helps clients move from early ideas to final construction plans with confidence.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-background relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="space-y-16">
            {STEPS.map((step, index) => (
              <FadeIn key={step.num} delay={index * 0.1} direction="up">
                <div className="relative pl-12 md:pl-0">
                  <div className="hidden md:block absolute left-[80px] top-24 bottom-[-64px] w-px bg-border last:hidden" />
                  <div className="md:hidden absolute left-[15px] top-12 bottom-[-64px] w-px bg-border last:hidden" />

                  <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
                    <div className="absolute left-0 md:relative md:left-auto flex-shrink-0">
                      <div className="w-8 h-8 md:w-20 md:h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display font-bold text-sm md:text-3xl shadow-lg shadow-primary/20 z-10 relative">
                        {step.num}
                      </div>
                    </div>

                    <div className="bg-card p-6 md:p-10 rounded-2xl border border-border shadow-sm flex-grow hover:shadow-md transition-shadow">
                      <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
                        {step.title}
                      </h2>
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

        </div>
      </section>

      {/* What to Bring */}
      <section className="py-16 bg-secondary border-y border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-6 text-center">What to Bring to Your First Meeting</h2>
            <p className="text-muted-foreground text-center mb-8">Don't worry about having everything figured out — the consultation is a conversation. But if you have any of these, they help:</p>
            <ul className="space-y-3 max-w-xl mx-auto">
              {[
                "Lot information, if you already own land",
                "Rough square footage goals",
                "Photos or inspiration images",
                "Must-have rooms or features",
                "Budget range, if known"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* What Happens After */}
      <section className="py-16 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4 text-center">What Happens After the Plans Are Complete?</h2>
            <p className="text-muted-foreground text-lg text-center leading-relaxed">
              Once your construction documents are finalized, they're ready for permitting and jobsite use. Your builder can review and price from them directly. If questions come up during construction, Stephen is available to clarify details and work through any revisions that may be needed.
            </p>
            <div className="flex flex-wrap gap-4 justify-center mt-8">
              <Link href="/services" className="text-primary font-semibold hover:underline">
                View our services →
              </Link>
              <span className="text-border">|</span>
              <Link href="/plans" className="text-primary font-semibold hover:underline">
                Browse stock house plans →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-secondary text-center">
        <div className="max-w-3xl mx-auto px-4">
          <FadeIn>
            <h2 className="text-3xl font-display font-bold text-foreground mb-6">Ready to take the first step?</h2>
            <p className="text-muted-foreground text-lg mb-8">
              The initial consultation is completely free. Let's discuss your ideas and see how Residential Designs can help.
            </p>
            <Link href="/contact">
              <Button size="lg">Schedule Consultation</Button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageLayout>
  );
}
