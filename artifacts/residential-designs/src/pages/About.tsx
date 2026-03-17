import { PageLayout } from "@/components/layout/PageLayout";
import { FadeIn } from "@/components/ui/FadeIn";
import { SEOHead } from "@/components/SEOHead";
import { Award, Heart, Lightbulb, MapPin, Ruler, MessageCircle } from "lucide-react";

export default function About() {
  return (
    <PageLayout>
      <SEOHead
        title="About Stephen Mathis, CPBD | Residential Designs | Hattiesburg, MS"
        description="Stephen Mathis, Certified Professional Building Designer, has served South Mississippi families for over 35 years. Learn about his approach, credentials, and design philosophy."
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
                  {/* architect reviewing blueprints */}
                  <img 
                    src="/images/about-stephen.jpg" 
                    alt="Architect reviewing plans" 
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
                </div>

                <div className="mt-10 pt-8 border-t border-border">
                  <p className="text-xs font-sans font-bold tracking-[0.2em] uppercase text-muted-foreground mb-5">Credentials &amp; Memberships</p>
                  <div className="flex flex-wrap items-center gap-8">
                    <img src="/images/logo-cpbd.png" alt="Certified Professional Building Designer" className="h-[136px] w-auto object-contain" />
                    <img src="/images/logo-aibd.png" alt="American Institute of Building Design" className="h-[109px] w-auto object-contain" />
                    <img src="/images/logo-nahb.png" alt="National Association of Home Builders" className="h-[95px] w-auto object-contain" />
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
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
                  <h4 className="text-xl font-display font-bold mb-3">{value.title}</h4>
                  <p className="text-white/90 leading-relaxed">{value.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
