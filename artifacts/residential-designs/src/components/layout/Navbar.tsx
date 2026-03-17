import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../ui/Button";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/plans", label: "Plans Gallery" },
  { href: "/process", label: "Process" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled ? "glass-nav py-3" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <img 
              src={`${import.meta.env.BASE_URL}images/rdi-logo.png`} 
              alt="Residential Designs Logo" 
              className={cn(
                "transition-all duration-300 group-hover:scale-105",
                isScrolled ? "h-10 w-auto" : "h-12 w-auto"
              )}
            />
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl md:text-2xl text-foreground leading-none tracking-tight">
                Residential Designs
              </span>
              <span className="font-sans text-[10px] md:text-xs tracking-widest text-primary font-bold uppercase mt-1">
                Stephen Mathis, CPBD
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                <span className={cn(
                  "font-sans text-sm font-semibold tracking-wide uppercase transition-colors hover:text-primary relative group py-2 cursor-pointer",
                  location === link.href ? "text-primary" : "text-foreground/80"
                )}>
                  {link.label}
                  <span className={cn(
                    "absolute bottom-0 left-0 w-full h-0.5 bg-primary transition-transform origin-left duration-300",
                    location === link.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )} />
                </span>
              </Link>
            ))}
            
            <div className="flex items-center gap-4 ml-4 border-l border-border pl-8">
              <a href="tel:6012644403" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                <span className="font-semibold text-sm">601-264-4403</span>
              </a>
              <Link href="/contact">
                <Button size="sm">Let's Talk</Button>
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span className={cn(
                    "block px-4 py-3 text-lg font-display font-medium rounded-md",
                    location === link.href ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
                  )}>
                    {link.label}
                  </span>
                </Link>
              ))}
              <div className="mt-4 pt-4 border-t border-border flex flex-col gap-4 px-4">
                <a href="tel:6012644403" className="flex items-center gap-3 text-foreground py-2">
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="font-semibold">601-264-4403</span>
                </a>
                <Link href="/contact" className="w-full">
                  <Button className="w-full">Request Consultation</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
