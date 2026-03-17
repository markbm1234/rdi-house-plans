import { PageLayout } from "@/components/layout/PageLayout";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { SEOHead } from "@/components/SEOHead";
import { Link } from "wouter";

const STEPS = [
  {
    num: "01",
    title: "Initial Consultation",
    desc: "We begin with a conversation about your project—your lot, your budget, your priorities, and how you want the home to function. Many clients bring sketches, photos, or examples of homes they like.",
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

export default function Process() {
  return (
    <PageLayout>
      <SEOHead
        title="Our Home Design Process | Consultation to Construction Plans | Residential Designs"
        description="Learn how Residential Designs works with clients from first conversation to final construction documents. A clear, practical process designed for South Mississippi families."
      />
      <section className="bg-foreground py-24 relative overflow-hidden">
        {/* Architect blueprint subtle texture background */}
        <div 
          className="absolute inset-0 opacity-10 mix-blend-overlay"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/blueprint-texture.png)`, backgroundSize: 'cover' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">A Clear, Straightforward Design Process</h1>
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
                  
                  {/* Timeline Line (Desktop) */}
                  <div className="hidden md:block absolute left-[80px] top-24 bottom-[-64px] w-px bg-border last:hidden" />
                  
                  {/* Timeline Line (Mobile) */}
                  <div className="md:hidden absolute left-[15px] top-12 bottom-[-64px] w-px bg-border last:hidden" />

                  <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
                    
                    {/* Number Badge */}
                    <div className="absolute left-0 md:relative md:left-auto flex-shrink-0">
                      <div className="w-8 h-8 md:w-20 md:h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display font-bold text-sm md:text-3xl shadow-lg shadow-primary/20 z-10 relative">
                        {step.num}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="bg-card p-6 md:p-10 rounded-2xl border border-border shadow-sm flex-grow hover:shadow-md transition-shadow">
                      <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
                        {step.title}
                      </h3>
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
