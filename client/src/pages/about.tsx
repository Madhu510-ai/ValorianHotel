import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Reveal, RevealImage } from "@/components/ui/reveal";
import architectureImage from "@assets/generated_images/minimalist_architectural_detail.png";
import interiorImage from "@assets/generated_images/curated_interior_design_detail.png";
import textureImage from "@assets/generated_images/abstract_architectural_texture.png";

export default function About() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow pt-24">
        {/* Page Header */}
        <section className="container mx-auto px-6 py-12 md:py-20">
          <div className="max-w-5xl mx-auto text-center">
            <Reveal>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light mb-8 text-primary">The Story</h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto">
                A dialogue between history and modernity. The Valorian stands as a testament to the evolving spirit of West Hollywood.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Architecture Section */}
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
               <RevealImage src={architectureImage} alt="Architecture" className="aspect-[4/5]" />
               <div>
                 <Reveal>
                   <h2 className="text-3xl font-serif mb-6">Architecture</h2>
                   <p className="text-muted-foreground font-light leading-relaxed mb-6">
                     Designed in collaboration with world-renowned architects, the structure itself is a study in contrast. 
                     Sharp, clean lines cut through the soft California light, creating a building that feels both imposing and inviting.
                   </p>
                   <p className="text-muted-foreground font-light leading-relaxed">
                     We utilized limestone, glass, and steel to create a facade that reflects the changing colors of the sky, 
                     grounding the building in its environment while asserting a distinctly modern identity.
                   </p>
                 </Reveal>
               </div>
            </div>
          </div>
        </section>

        {/* Interior/Design Section */}
        <section className="py-12 md:py-24 bg-secondary/20">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
               <div className="order-2 md:order-1">
                 <Reveal>
                   <h2 className="text-3xl font-serif mb-6">Design & Curation</h2>
                   <p className="text-muted-foreground font-light leading-relaxed mb-6">
                     Every interior space has been curated to tell a story. From the bespoke furniture pieces commissioned from 
                     local artisans to the hand-selected art collection that adorns the walls, no detail has been overlooked.
                   </p>
                   <p className="text-muted-foreground font-light leading-relaxed">
                     The result is an atmosphere of quiet luxury—spaces that feel lived-in, warm, and sophisticated without 
                     being ostentatious. It is a design language that whispers rather than shouts.
                   </p>
                 </Reveal>
               </div>
               <RevealImage src={interiorImage} alt="Interior Design" className="aspect-[4/5] order-1 md:order-2" />
            </div>
          </div>
        </section>
        
        {/* Culture Section */}
        <section className="py-24">
           <div className="container mx-auto px-6 text-center">
              <Reveal>
                 <div className="max-w-3xl mx-auto">
                    <img src={textureImage} alt="Texture" className="w-24 h-24 object-cover rounded-full mx-auto mb-8 opacity-80" />
                    <h2 className="text-4xl font-serif mb-8">West Hollywood Culture</h2>
                    <p className="text-muted-foreground font-light leading-relaxed text-lg">
                       We are proud to be part of the vibrant tapestry of West Hollywood. The Valorian draws inspiration from 
                       the creative energy of the Sunset Strip, the fashion heritage of the Design District, and the 
                       progressive spirit that defines this unique corner of Los Angeles.
                    </p>
                 </div>
              </Reveal>
           </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
