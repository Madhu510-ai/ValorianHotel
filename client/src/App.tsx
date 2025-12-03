import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Rooms from "@/pages/rooms";
import GenericPage from "@/pages/generic";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/rooms" component={Rooms}/>
      
      <Route path="/dining">
        <GenericPage 
          title="Dining & Bars" 
          subtitle="Culinary artistry meets West Hollywood soul. Experience our rooftop lounge and intimate speakeasy."
          content="Our dining venues are designed to be destinations in themselves. From the sun-drenched rooftop terrace offering panoramic views of the Hollywood Hills to the moody, intimate atmosphere of our signature bar, every space invites you to linger. Our menus feature locally sourced, seasonal ingredients crafted into dishes that are both sophisticated and approachable."
        />
      </Route>
      
      <Route path="/experiences">
         <GenericPage 
          title="Experiences" 
          subtitle="Curated moments designed to immerse you in the culture and energy of Los Angeles."
          content="The Valorian is your gateway to the best of West Hollywood. Whether it's a private yoga session on our terrace, a guided tour of the local art scene, or exclusive access to the city's most sought-after clubs, our concierge team is dedicated to crafting unforgettable experiences tailored to your interests."
        />
      </Route>

      <Route path="/events">
         <GenericPage 
          title="Meetings & Events" 
          subtitle="Sophisticated spaces for intimate gatherings, press junkets, and exclusive celebrations."
          content="Elevate your next event in our versatile venues. From our private screening room to the expansive rooftop terrace, The Valorian offers the perfect backdrop for any occasion. Our dedicated events team will ensure every detail is executed flawlessly, from custom menus to state-of-the-art technology."
        />
      </Route>

      <Route path="/gallery">
         <GenericPage 
          title="Gallery" 
          subtitle="A visual journey through the design, architecture, and atmosphere of The Valorian."
          content="Explore the visual narrative of our hotel. From the grand lobby with its soaring ceilings to the quiet corners of our guest rooms, every image tells a story of craftsmanship and attention to detail. See how light and shadow play across our textured surfaces and how our curated art collection complements the modern architecture."
        />
      </Route>

      <Route path="/offers">
         <GenericPage 
          title="Offers" 
          subtitle="Exclusive packages and seasonal offers designed to enhance your stay."
          content="Discover our latest offers, including extended stay privileges, dining credits, and wellness packages. Whether you're planning a romantic getaway or a business trip, our curated offers provide exceptional value and unique experiences. Check back regularly for seasonal updates."
        />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
