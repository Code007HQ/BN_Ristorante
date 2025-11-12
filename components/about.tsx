import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="order-2 md:order-1">
            <Image
              src="/italian-chef-marco-cooking-in-restaurant-kitchen.jpg"
              alt="Chef Marco Valentini"
              width={800}
              height={600}
              className="w-full h-96 object-cover rounded-sm shadow-lg"
            />
            {/* <img
              src="/italian-chef-marco-cooking-in-restaurant-kitchen.jpg"
              alt="Chef Marco Valentini"
              className="w-full h-96 object-cover rounded-sm shadow-lg"
            /> */}
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
              Our Story
            </h2>
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Born from a passion for Italian culinary traditions, Bella Notte
              brings three generations of family recipes to your table. Our
              chef, Marco Valentini, trained in Florence and brings authentic
              Tuscan flavors with a modern, innovative approach.
            </p>
            <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
              Every dish tells a story, every ingredient is carefully sourced,
              and every meal is a celebration of life, family, and the art of
              exceptional cuisine.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-1 h-12 bg-accent" />
              <div>
                <p className="font-serif text-2xl text-primary">
                  Chef Marco Valentini
                </p>
                <p className="text-foreground/60">Trained in Florence, Italy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
