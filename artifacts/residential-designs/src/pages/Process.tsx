import { PageLayout } from "@/components/layout/PageLayout";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { Link } from "wouter";

const STEPS = [
  {
    num: "01",
    title: "Initial Consultation",
    desc: "We start with a conversation. Tell Stephen about your land, your lifestyle, your vision, and your budget. This is the most important step — and it's completely pressure-free. We want to ensure we're the right fit for your project.",
  },
  {
    num: "02",
    title: "Review of Needs, Style & Budget",
    desc: "Stephen helps you think through what you actually need in a home — room counts, traffic flow, storage, outdoor living, and style preferences. He brings practical ideas and considerations you may not have thought of.",
  },
  {
    num: "03",
    title: "Concept Development",
    desc: "Based on your input, Stephen develops initial design concepts. You'll see your ideas begin to take shape in a real floor plan and exterior elevation design. This is where the vision starts becoming real.",
  },
  {
    num: "04",
    title: "Design Revisions",
    desc: "Your feedback matters. Stephen works through revisions with you until the design truly fits your vision. We refine the layout, tweak the elevations, and ensure every square foot serves a purpose. The goal is a plan you're excited to build.",
  },
  {
    num: "05",
    title: "Final Plan Preparation",
    desc: "Once the design is fully approved, Stephen prepares complete, buildable construction documents. These highly detailed plans are ready for your builder to price and build, and for local permitting authorities to review.",
  }
];

export default function Process() {
  return (
    <PageLayout>
      <section className="bg-foreground py-24 relative overflow-hidden">
        {/* Architect blueprint subtle texture background */}
        <div 
          className="absolute inset-0 opacity-10 mix-blend-overlay"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/blueprint-texture.png)`, backgroundSize: 'cover' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">Our Design Process</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              A clear, collaborative, and proven approach to taking your home from concept to construction-ready plans.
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
