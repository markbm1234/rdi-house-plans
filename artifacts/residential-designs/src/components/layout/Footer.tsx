import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <h3 className="font-display text-2xl font-bold text-white mb-4">Residential Designs</h3>
            <p className="text-white/70 mb-6 font-sans leading-relaxed">
              Timeless home design created for the way you live. Serving Hattiesburg and South Mississippi with custom and stock residential plans for over 35 years.
            </p>
            <p className="text-accent font-semibold tracking-wide text-sm uppercase">
              Stephen Mathis, CPBD
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-6">Explore</h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Stephen" },
                { href: "/services", label: "Our Services" },
                { href: "/plans", label: "Plans Gallery" },
                { href: "/process", label: "Design Process" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-white/70 hover:text-white transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-3">
              <li className="text-white/70">Custom Home Design</li>
              <li className="text-white/70">Stock House Plans</li>
              <li className="text-white/70">Plan Modifications</li>
              <li className="text-white/70">Additions & Renovations</li>
              <li className="text-white/70">Small Commercial</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:6012644403" className="flex items-start gap-3 text-white/70 hover:text-white transition-colors group">
                  <Phone className="w-5 h-5 text-accent mt-0.5 group-hover:scale-110 transition-transform" />
                  <span>601-264-4403</span>
                </a>
              </li>
              <li>
                <a href="mailto:stephen@residentialdesigns.com" className="flex items-start gap-3 text-white/70 hover:text-white transition-colors group">
                  <Mail className="w-5 h-5 text-accent mt-0.5 group-hover:scale-110 transition-transform" />
                  <span>stephen@residentialdesigns.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 text-accent mt-0.5" />
                <span>Hattiesburg, MS<br/>Serving South Mississippi</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            &copy; {currentYear} Residential Designs. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <span>Certified Professional Building Designer (CPBD)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
