import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Reveal, RevealImage } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { ROOMS_DATA } from "@/lib/constants";
import { BookingModal } from "@/components/ui/booking-modal";
import suiteImage from "@assets/generated_images/high-end_minimalist_hotel_suite.png";
import terraceImage from "@assets/generated_images/bright_luxury_room_with_terrace.png";
import penthouseImage from "@assets/generated_images/luxury_penthouse_living_area.png";

const ROOM_IMAGES = {
  "deluxe-king": terraceImage,
  "terrace-suite": suiteImage,
  "valorian-penthouse": penthouseImage
};

export default function Rooms() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow pt-24">
        {/* Page Header */}
        <section className="container mx-auto px-6 py-12 md:py-20 border-b border-border/40">
          <div className="max-w-4xl">
            <Reveal>
              <h1 className="text-5xl md:text-7xl font-serif font-light mb-6 text-primary">Rooms & Suites</h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
                Retreat into a world of quiet luxury. Each room is a thoughtful composition of texture, light, and space, designed to offer a respite from the city's energy.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Room List */}
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-6 space-y-24 md:space-y-32">
            {ROOMS_DATA.map((room, index) => (
              <div key={room.id} className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center ${index % 2 === 1 ? "md:direction-rtl" : ""}`}>
                {/* Image Side */}
                <div className={`md:col-span-7 ${index % 2 === 1 ? "md:order-2" : "md:order-1"}`}>
                  <RevealImage 
                    src={ROOM_IMAGES[room.id as keyof typeof ROOM_IMAGES] || suiteImage} 
                    alt={room.title}
                    className="aspect-[16/10] w-full shadow-sm"
                  />
                </div>

                {/* Content Side */}
                <div className={`md:col-span-5 ${index % 2 === 1 ? "md:order-1" : "md:order-2"}`}>
                  <Reveal delay={0.3}>
                    <div className="mb-6 flex items-center gap-4">
                       <span className="text-xs uppercase tracking-widest text-muted-foreground border-b border-border pb-1">{room.size}</span>
                       <span className="text-xs uppercase tracking-widest text-muted-foreground border-b border-border pb-1">{room.price}</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-serif mb-4 text-primary">{room.title}</h2>
                    <p className="text-muted-foreground font-light leading-relaxed mb-8">
                      {room.description}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-10 text-sm font-medium text-primary/80">
                      {room.features.map(feature => (
                        <span key={feature} className="flex items-center gap-2">
                          <span className="w-1 h-1 bg-accent rounded-full" /> {feature}
                        </span>
                      ))}
                    </div>

                    <BookingModal 
                      trigger={
                        <Button 
                          className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8 py-6 uppercase tracking-widest text-xs w-full md:w-auto"
                        >
                          Book This Room
                        </Button>
                      }
                    />
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Bottom CTA */}
        <section className="py-24 bg-secondary/30 text-center">
          <div className="container mx-auto px-6">
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-serif mb-6 text-primary">Not sure which to choose?</h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-10 font-light">
                Our concierge team is available to help you select the perfect accommodation for your stay in West Hollywood.
              </p>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-none px-8 py-6 uppercase tracking-widest text-xs">
                Contact Concierge
              </Button>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
