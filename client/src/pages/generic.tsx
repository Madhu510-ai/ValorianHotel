import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Reveal, RevealImage } from "@/components/ui/reveal";
import textureImage from "@assets/generated_images/abstract_architectural_texture.png";

export default function GenericPage({ title, subtitle, content }: { title: string, subtitle: string, content: string }) {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow pt-24">
        <section className="container mx-auto px-6 py-12 md:py-20 border-b border-border/40">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
             <div className="md:col-span-8">
                <Reveal>
                  <h1 className="text-5xl md:text-7xl font-serif font-light mb-6 text-primary">{title}</h1>
                </Reveal>
                <Reveal delay={0.2}>
                  <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
                    {subtitle}
                  </p>
                </Reveal>
             </div>
          </div>
        </section>
        
        <section className="py-12 md:py-24">
           <div className="container mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                 <div className="md:col-span-4">
                    <RevealImage src={textureImage} alt="Texture" className="aspect-[3/4]" />
                 </div>
                 <div className="md:col-span-8">
                    <Reveal delay={0.3}>
                       <div className="prose prose-lg font-light text-muted-foreground max-w-none">
                          <p>{content}</p>
                          <p>Content coming soon. This is a placeholder page for the prototype.</p>
                       </div>
                    </Reveal>
                 </div>
              </div>
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
