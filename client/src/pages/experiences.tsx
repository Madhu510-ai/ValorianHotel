import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Reveal, RevealImage } from "@/components/ui/reveal";
import { EXPERIENCES_DATA } from "@/lib/constants";
import lobbyBarImage from "@assets/generated_images/intimate_luxury_hotel_lobby_bar.png";
import rooftopImage from "@assets/generated_images/luxury_rooftop_pool_lounge_at_sunset.png";
import skylineImage from "@assets/generated_images/panoramic_west_hollywood_skyline_view.png";
import neighborhoodImage from "@assets/generated_images/west_hollywood_fashion_district.png";

const EXPERIENCE_IMAGES = {
  "lobby-bar": lobbyBarImage,
  "rooftop": rooftopImage,
  "skyline": skylineImage,
  "neighborhood": neighborhoodImage
};

export default function Experiences() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow pt-24">
        {/* Page Header */}
        <section className="container mx-auto px-6 py-12 md:py-20 border-b border-border/40">
          <div className="max-w-4xl">
            <Reveal>
              <h1 className="text-5xl md:text-7xl font-serif font-light mb-6 text-primary">Experiences</h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
                Curated moments designed to immerse you in the culture and energy of Los Angeles.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Editorial Cards */}
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-6 space-y-32">
            {EXPERIENCES_DATA.map((item, index) => (
              <div key={item.id} className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center ${index % 2 === 1 ? "md:direction-rtl" : ""}`}>
                {/* Image Side */}
                <div className={`md:col-span-8 ${index % 2 === 1 ? "md:order-2" : "md:order-1"}`}>
                  <RevealImage 
                    src={EXPERIENCE_IMAGES[item.id as keyof typeof EXPERIENCE_IMAGES]} 
                    alt={item.title}
                    className="aspect-[16/9] w-full shadow-sm"
                  />
                </div>

                {/* Content Side */}
                <div className={`md:col-span-4 ${index % 2 === 1 ? "md:order-1" : "md:order-2"}`}>
                  <Reveal delay={0.3}>
                    <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground block mb-4">0{index + 1}</span>
                    <h2 className="text-3xl md:text-4xl font-serif mb-6 text-primary leading-tight">{item.title}</h2>
                    <p className="text-muted-foreground font-light leading-relaxed mb-8 text-lg">
                      {item.description}
                    </p>
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
