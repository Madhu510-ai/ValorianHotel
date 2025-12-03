import { Link } from "wouter";
import { BOOKING_URL } from "@/lib/constants";
import logo from "@assets/image_1764746369945.png";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          
          <div className="md:col-span-5 space-y-8">
            <img src={logo} alt="THE VALORIAN" className="h-20 w-auto -ml-2" />
            <p className="text-muted-foreground max-w-md leading-relaxed font-light">
              A re-imagined luxury lifestyle destination in the heart of West Hollywood. 
              Where quiet confidence meets modern restraint.
            </p>
            <div className="pt-4">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="inline-block border-b border-white/30 pb-1 text-sm uppercase tracking-widest hover:border-white transition-colors">
                Reserve Your Stay
              </a>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7 space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] text-white/50 font-medium">Explore</h4>
            <ul className="space-y-4 text-sm font-light text-white/80">
              <li><Link href="/rooms"><a className="hover:text-white transition-colors">Rooms & Suites</a></Link></li>
              <li><Link href="/dining"><a className="hover:text-white transition-colors">Dining & Bars</a></Link></li>
              <li><Link href="/experiences"><a className="hover:text-white transition-colors">Experiences</a></Link></li>
              <li><Link href="/about"><a className="hover:text-white transition-colors">Story</a></Link></li>
              <li><Link href="/offers"><a className="hover:text-white transition-colors">Offers</a></Link></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] text-white/50 font-medium">Contact</h4>
            <address className="not-italic text-sm font-light text-white/80 space-y-2">
              <p>8490 Sunset Boulevard</p>
              <p>West Hollywood, CA 90069</p>
              <p className="pt-4">+1 (323) 555-0199</p>
              <p><a href="mailto:concierge@thevalorian.com" className="hover:text-white transition-colors">concierge@thevalorian.com</a></p>
            </address>
             <div className="pt-4">
                <Link href="/contact"><a className="text-xs uppercase tracking-wider border-b border-white/30 pb-1 hover:border-white transition-colors">Contact Us</a></Link>
             </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40 uppercase tracking-wider">
          <p>&copy; {new Date().getFullYear()} The Valorian. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
