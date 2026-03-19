import { PageLayout } from "@/components/layout/PageLayout";
import { SEOHead } from "@/components/SEOHead";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput, useSubmitContact } from "@/hooks/use-contact";

const CONTACT_PAGE_SCHEMA = {
  "@type": "ContactPage",
  "name": "Contact Residential Designs | Hattiesburg, MS Home Designer",
  "url": "https://www.residentialdesigns.com/contact",
  "description": "Contact Stephen Mathis, CPBD for custom home design, stock house plans, and plan modifications in Hattiesburg and South Mississippi.",
  "mainEntity": {
    "@type": "ProfessionalService",
    "name": "Residential Designs",
    "telephone": "+16012644403",
    "email": "stephen@residentialdesigns.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "6659 Hwy 98 West",
      "addressLocality": "Hattiesburg",
      "addressRegion": "MS",
      "postalCode": "39402",
      "addressCountry": "US"
    }
  }
};

export default function Contact() {
  const mutation = useSubmitContact();
  
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      projectType: "",
      location: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactInput) => {
    mutation.mutate(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  return (
    <PageLayout>
      <SEOHead
        title="Contact Residential Designs | Hattiesburg, MS Home Designer"
        description="Contact Stephen Mathis, CPBD for custom home design, stock house plans, and plan modifications in Hattiesburg and South Mississippi."
        canonical="https://www.residentialdesigns.com/contact"
        schemas={[CONTACT_PAGE_SCHEMA]}
      />
      <section className="bg-secondary py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-6">Start Your Home Design</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tell us a little about your project and we'll follow up to discuss next steps. Whether you're building in Hattiesburg, Petal, Oak Grove, Sumrall, or elsewhere in South Mississippi, Residential Designs can help you move from idea to practical, builder-ready plans.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Contact Info */}
            <div className="lg:col-span-4 space-y-10">
              <FadeIn direction="right">
                <h2 className="text-2xl font-display font-bold text-foreground mb-6">Get in Touch</h2>
                
                <div className="space-y-6">
                  <a href="tel:6012644403" className="flex items-start gap-4 group">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Phone className="w-5 h-5 text-primary group-hover:text-current" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Phone</p>
                      <p className="text-lg font-semibold text-foreground">601-264-4403</p>
                    </div>
                  </a>

                  <a href="mailto:stephen@residentialdesigns.com" className="flex items-start gap-4 group">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Mail className="w-5 h-5 text-primary group-hover:text-current" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Email</p>
                      <p className="text-lg font-semibold text-foreground">stephen@residentialdesigns.com</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Service Area</p>
                      <p className="text-lg font-medium text-foreground">Hattiesburg & <br/>South Mississippi</p>
                      <p className="text-sm text-muted-foreground mt-1">Petal, Oak Grove, Sumrall, Purvis, Columbia, and surrounding communities</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 p-6 bg-card border border-border rounded-xl shadow-sm">
                  <h3 className="font-display font-bold text-xl mb-3">Office Hours</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex justify-between"><span>Monday - Friday</span> <span>8:00 AM - 5:00 PM</span></li>
                    <li className="flex justify-between"><span>Saturday - Sunday</span> <span>Closed</span></li>
                  </ul>
                  <p className="text-sm italic mt-4 pt-4 border-t border-border">Consultations by appointment</p>
                </div>

                {/* What happens next */}
                <div className="mt-6 p-6 bg-primary/5 border border-primary/20 rounded-xl">
                  <h3 className="font-display font-bold text-lg text-foreground mb-3">What Happens Next?</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    After you submit the form, Stephen will review your project details and follow up to discuss next steps. The initial consultation is free.
                  </p>
                </div>
              </FadeIn>
            </div>

            {/* Form */}
            <div className="lg:col-span-8">
              <FadeIn direction="left" delay={0.2}>
                <div className="bg-card p-8 md:p-12 rounded-2xl shadow-lg border border-border/50">
                  
                  {mutation.isSuccess ? (
                    <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                        <CheckCircle2 className="w-10 h-10 text-primary" />
                      </div>
                      <h3 className="text-3xl font-display font-bold mb-4">Message Sent!</h3>
                      <p className="text-lg text-muted-foreground max-w-md mx-auto mb-8">
                        Thank you for reaching out to Residential Designs. Stephen will review your information and get back to you shortly.
                      </p>
                      <Button onClick={() => mutation.reset()}>Send Another Message</Button>
                    </div>
                  ) : (
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="name" className="text-sm font-semibold text-foreground block">Full Name</label>
                          <input 
                            id="name"
                            className="w-full px-4 py-3 rounded-lg bg-background border-2 border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                            placeholder="John Doe"
                            {...form.register("name")}
                          />
                          {form.formState.errors.name && <p className="text-destructive text-sm mt-1">{form.formState.errors.name.message}</p>}
                        </div>
                        
                        <div className="space-y-2">
                          <label htmlFor="email" className="text-sm font-semibold text-foreground block">Email Address</label>
                          <input 
                            id="email"
                            type="email"
                            className="w-full px-4 py-3 rounded-lg bg-background border-2 border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                            placeholder="john@example.com"
                            {...form.register("email")}
                          />
                          {form.formState.errors.email && <p className="text-destructive text-sm mt-1">{form.formState.errors.email.message}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="phone" className="text-sm font-semibold text-foreground block">Phone Number</label>
                          <input 
                            id="phone"
                            className="w-full px-4 py-3 rounded-lg bg-background border-2 border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                            placeholder="(601) 555-0123"
                            {...form.register("phone")}
                          />
                          {form.formState.errors.phone && <p className="text-destructive text-sm mt-1">{form.formState.errors.phone.message}</p>}
                        </div>
                        
                        <div className="space-y-2">
                          <label htmlFor="location" className="text-sm font-semibold text-foreground block">Project Location (City/County)</label>
                          <input 
                            id="location"
                            className="w-full px-4 py-3 rounded-lg bg-background border-2 border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                            placeholder="e.g. Hattiesburg, MS"
                            {...form.register("location")}
                          />
                          {form.formState.errors.location && <p className="text-destructive text-sm mt-1">{form.formState.errors.location.message}</p>}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="projectType" className="text-sm font-semibold text-foreground block">Project Type</label>
                        <select 
                          id="projectType"
                          className="w-full px-4 py-3 rounded-lg bg-background border-2 border-border text-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 appearance-none"
                          {...form.register("projectType")}
                        >
                          <option value="">Select a project type...</option>
                          <option value="custom">Custom Home Design</option>
                          <option value="stock">Stock House Plan Inquiry</option>
                          <option value="modification">Plan Modification</option>
                          <option value="addition">Addition / Renovation</option>
                          <option value="commercial">Small Commercial</option>
                          <option value="other">Other</option>
                        </select>
                        {form.formState.errors.projectType && <p className="text-destructive text-sm mt-1">{form.formState.errors.projectType.message}</p>}
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-semibold text-foreground block">Tell us about your project</label>
                        <textarea 
                          id="message"
                          rows={5}
                          className="w-full px-4 py-3 rounded-lg bg-background border-2 border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 resize-none"
                          placeholder="Briefly describe what you're looking to build, if you own land yet, and any specific ideas you have..."
                          {...form.register("message")}
                        />
                        {form.formState.errors.message && <p className="text-destructive text-sm mt-1">{form.formState.errors.message.message}</p>}
                      </div>

                      {mutation.isError && (
                        <div className="p-4 bg-destructive/10 text-destructive rounded-lg border border-destructive/20 text-sm">
                          There was an error submitting your form. Please try again or call us directly.
                        </div>
                      )}

                      <Button type="submit" size="lg" className="w-full text-lg bg-primary hover:bg-primary/90 text-primary-foreground" isLoading={mutation.isPending}>
                        Send Message
                      </Button>
                    </form>
                  )}

                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
