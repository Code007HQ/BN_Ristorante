import Header from "@/components/header";
import Hero from "@/components/hero";
import About from "@/components/about";
import Highlights from "@/components/highlights";
import Menu from "@/components/menu";
import Testimonials from "@/components/testimonials";
import CTA from "@/components/cta";
import Footer from "@/components/footer";

export const metadata = {
  title: "Bella Notte Ristorante | Authentic Italian Cuisine",
  description:
    "Experience authentic Tuscan cuisine at Bella Notte Ristorante. Award-winning wine list, handcrafted pasta, and intimate ambiance in downtown.",
};

export default function Home() {
  return (
    <main className="bg-background">
      <Header />
      <Hero />
      <About />
      <Highlights />
      <Menu />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
