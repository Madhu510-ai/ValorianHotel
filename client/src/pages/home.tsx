import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Reveal, RevealImage } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { BOOKING_URL } from "@/lib/constants";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/luxury_hotel_exterior_at_dusk.png";
import roomImage from "@assets/generated_images/high-end_minimalist_hotel_suite.png";
import diningImage from "@assets/generated_images/moody_luxury_hotel_bar_detail.png";
import textureImage from "@assets/generated_images/abstract_architectural_texture.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary/10 selection:text-primary">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-screen w-full overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
             <img 
              src={heroImage} 
              alt="The Valorian Exterior" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30" />
            {/* Subtle gradient at bottom for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 h-full container mx-auto px-6 flex flex-col justify-center items-center text-center text-white pb-20">
            <Reveal delay={0.5}>
              <h2 className="text-sm md:text-base uppercase tracking-[0.3em] mb-6 font-medium text-white/90">
                West Hollywood, Reimagined
              </h2>
            </Reveal>
            <Reveal delay={0.7}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light tracking-wide mb-10 leading-tight">
                Quiet Confidence.<br />
                Modern Restraint.
              </h1>
            </Reveal>
            <Reveal delay={0.9}>
              <Button 
                asChild 
                className="bg-white/90 backdrop-blur-md text-black border border-white/50 hover:bg-white hover:scale-[1.02] rounded-sm px-12 py-7 text-xs uppercase tracking-[0.2em] transition-all duration-500 ease-out shadow-2xl"
              >
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  Book Your Stay
                </a>
              </Button>
            </Reveal>
          </div>
        </section>

        {/* Introduction / Story */}
        <section className="py-24 md:py-32 bg-background">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
              <div className="md:col-span-7">
                <Reveal>
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] mb-8 text-primary">
                    An ethereal blend of <span className="italic text-muted-foreground">elegance</span> and mystery in the heart of the city.
                  </h2>
                </Reveal>
                <Reveal delay={0.4}>
                  <p className="text-muted-foreground text-lg leading-relaxed max-w-xl font-light">
                    The Valorian is more than a hotel; it is a cinematic backdrop for your West Hollywood story. 
                    Designed with a minimalist aesthetic and bespoke details, we offer a sanctuary of refined luxury 
                    just steps from the Sunset Strip.
                  </p>
                  <div className="mt-10">
                    <a href="/about" className="inline-flex items-center gap-2 text-primary uppercase tracking-widest text-xs font-medium hover:opacity-60 transition-opacity">
                      Discover Our Story <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </Reveal>
              </div>
              <div className="md:col-span-4 md:col-start-9">
                <RevealImage 
                   src={textureImage}
                   alt="Architectural Detail"
                   className="aspect-[3/4]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Rooms Preview */}
        <section className="py-24 bg-secondary/30">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <Reveal>
                <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-4">Accommodations</h3>
                <h2 className="text-4xl md:text-5xl font-serif text-primary">Sanctuaries of Calm</h2>
              </Reveal>
              <Reveal delay={0.2}>
                <Button variant="outline" asChild className="rounded-none border-primary text-primary hover:bg-primary hover:text-white px-8 py-6 uppercase tracking-widest text-xs">
                  <a href="/rooms">View All Suites</a>
                </Button>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12">
              <Reveal className="group cursor-pointer">
                <div className="overflow-hidden mb-6">
                  <RevealImage 
                    src={roomImage} 
                    alt="Luxury Suite" 
                    className="aspect-[16/10] transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-2xl font-serif mb-2 group-hover:text-muted-foreground transition-colors">The Valorian Suite</h3>
                <p className="text-muted-foreground font-light">Panoramic views, private terrace, 850 sq ft.</p>
              </Reveal>
              
              <Reveal delay={0.3} className="group cursor-pointer md:mt-24">
                <div className="overflow-hidden mb-6">
                   {/* Using the same image for demo, in real app would be different */}
                   <RevealImage 
                    src={roomImage} 
                    alt="Deluxe King" 
                    className="aspect-[16/10] transition-transform duration-700 group-hover:scale-105 grayscale-[20%]"
                  />
                </div>
                <h3 className="text-2xl font-serif mb-2 group-hover:text-muted-foreground transition-colors">Deluxe King Terrace</h3>
                <p className="text-muted-foreground font-light">City views, soaking tub, bespoke furnishings.</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Dining / Experiences */}
        <section className="py-0">
          <div className="grid grid-cols-1 md:grid-cols-2 h-auto md:h-[80vh]">
            <div className="relative h-[60vh] md:h-full overflow-hidden group">
               <img 
                src={diningImage} 
                alt="The Bar" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-12">
                <Reveal>
                  <h3 className="text-white text-4xl md:text-5xl font-serif mb-4">The Bar</h3>
                  <p className="text-white/80 max-w-xs mx-auto mb-8 font-light">
                    Artisanal cocktails and small plates in a moody, intimate setting.
                  </p>
                  <Button variant="outline" className="text-white border-white hover:bg-white hover:text-black rounded-none uppercase tracking-widest text-xs px-8">
                    Reserve Table
                  </Button>
                </Reveal>
              </div>
            </div>
            
            <div className="bg-primary text-primary-foreground flex flex-col justify-center p-12 md:p-24">
              <Reveal>
                <h3 className="text-accent uppercase tracking-[0.2em] text-xs mb-6">Experiences</h3>
                <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
                  Curated for the <br/> Modern Traveler
                </h2>
                <ul className="space-y-6 font-light text-white/80 mb-12">
                  <li className="flex items-start gap-4">
                    <span className="text-accent block mt-1.5 w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Rooftop pool with 360° Hollywood Hills views</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-accent block mt-1.5 w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Private wellness sanctuary and spa services</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-accent block mt-1.5 w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Curated art collection featuring local artists</span>
                  </li>
                </ul>
                <Button asChild className="bg-white text-primary hover:bg-accent hover:text-primary w-fit rounded-none px-8 py-6 uppercase tracking-widest text-xs">
                  <a href="#experiences">Explore Experiences</a>
                </Button>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
