import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, BOOKING_URL } from "@/lib/constants";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location === "/";

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b border-transparent",
        isScrolled || mobileMenuOpen
          ? "bg-background/95 backdrop-blur-md py-4 border-border/40"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className={cn(
            "text-2xl md:text-3xl font-serif tracking-widest font-medium transition-colors duration-300",
            !isScrolled && isHome && !mobileMenuOpen ? "text-white" : "text-primary"
          )}>
            THE VALORIAN
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link key={link.name} href={link.href}>
              <a className={cn(
                "text-sm uppercase tracking-widest font-medium transition-colors hover:opacity-70",
                !isScrolled && isHome ? "text-white/90" : "text-foreground"
              )}>
                {link.name}
              </a>
            </Link>
          ))}
          <Button 
            asChild 
            className={cn(
              "rounded-sm px-8 tracking-widest uppercase text-[11px] font-medium h-9 transition-all duration-300 border",
              !isScrolled && isHome 
                ? "bg-transparent border-white text-white hover:bg-white hover:text-black" 
                : "bg-transparent border-primary text-primary hover:bg-primary hover:text-white"
            )}
          >
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Now</a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
           {mobileMenuOpen ? (
             <X className="h-6 w-6 text-foreground" />
           ) : (
             <Menu className={cn("h-6 w-6", !isScrolled && isHome ? "text-white" : "text-foreground")} />
           )}
        </button>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-background z-40 flex flex-col items-center justify-center pt-20 animate-in fade-in duration-300">
            <div className="flex flex-col items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link key={link.name} href={link.href}>
                  <a 
                    className="text-2xl font-serif text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                </Link>
              ))}
               <Button 
                asChild 
                className="rounded-none px-10 py-6 mt-8 tracking-widest uppercase text-sm"
              >
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Now</a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
