import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background pt-20 pb-10 relative overflow-hidden">
      {/* Architectural blueprint pattern */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="footer-arch" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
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
        <rect width="100%" height="100%" fill="url(#footer-arch)"/>
      </svg>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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

        <div className="border-t border-white/10 pt-8 pb-6 flex flex-wrap items-center justify-center gap-8">
          <img src="/images/logo-cpbd.png" alt="Certified Professional Building Designer" className="h-24 w-auto object-contain brightness-0 invert opacity-60" />
          <img src="/images/logo-aibd.png" alt="American Institute of Building Design" className="h-20 w-auto object-contain brightness-0 invert opacity-60" />
          <img src="/images/logo-nahb.png" alt="National Association of Home Builders" className="h-[72px] w-auto object-contain brightness-0 invert opacity-60" />
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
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
