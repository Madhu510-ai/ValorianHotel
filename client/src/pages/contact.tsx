import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <section className="container mx-auto px-6 py-12 md:py-20">
          <div className="max-w-4xl">
            <Reveal>
              <h1 className="text-5xl md:text-7xl font-serif font-light mb-6 text-primary">Contact Us</h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
                We are here to assist you. Please reach out to our team for any inquiries regarding your stay or events.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="py-12 md:py-24 border-t border-border/40">
          <div className="container mx-auto px-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <Reveal delay={0.3}>
                   <h2 className="text-2xl font-serif mb-6">The Valorian West Hollywood</h2>
                   <address className="not-italic text-muted-foreground font-light leading-relaxed space-y-2">
                      <p>8490 Sunset Boulevard</p>
                      <p>West Hollywood, CA 90069</p>
                      <p>United States</p>
                   </address>
                   
                   <div className="mt-10 space-y-4">
                      <div>
                         <h3 className="text-xs uppercase tracking-widest text-primary mb-2">General Inquiries</h3>
                         <a href="mailto:info@thevalorian.com" className="text-muted-foreground hover:text-primary transition-colors">info@thevalorian.com</a>
                      </div>
                      <div>
                         <h3 className="text-xs uppercase tracking-widest text-primary mb-2">Concierge</h3>
                         <a href="mailto:concierge@thevalorian.com" className="text-muted-foreground hover:text-primary transition-colors">concierge@thevalorian.com</a>
                      </div>
                      <div>
                         <h3 className="text-xs uppercase tracking-widest text-primary mb-2">Press</h3>
                         <a href="mailto:press@thevalorian.com" className="text-muted-foreground hover:text-primary transition-colors">press@thevalorian.com</a>
                      </div>
                   </div>
                </Reveal>

                <Reveal delay={0.4}>
                   <h2 className="text-2xl font-serif mb-6">Phone</h2>
                   <div className="space-y-4">
                      <div>
                         <h3 className="text-xs uppercase tracking-widest text-primary mb-2">Reservations</h3>
                         <p className="text-muted-foreground">+1 (323) 555-0199</p>
                      </div>
                      <div>
                         <h3 className="text-xs uppercase tracking-widest text-primary mb-2">Hotel Front Desk</h3>
                         <p className="text-muted-foreground">+1 (323) 555-0100</p>
                      </div>
                   </div>
                </Reveal>
             </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
