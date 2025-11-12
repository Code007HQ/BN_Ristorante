import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      {/* <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url(/hero.png)",
        }}
      /> */}

      <Image
        src="/hero.png"
        alt="Hero background"
        fill
        priority
        className="absolute inset-0 object-cover object-center z-0"
      />
      <div className="absolute inset-0 bg-black/40 z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-accent mb-6 leading-tight text-balance">
          An Evening of Authentic Italian Excellence
        </h1>
        <p className="text-lg md:text-xl text-accent/90 mb-8 max-w-2xl mx-auto text-balance">
          Experience the warmth of Tuscany in the heart of the city. Fresh
          handmade pasta, wood-fired pizzas, and wines curated from Italy&apos;s
          finest vineyards.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition font-medium">
            Reserve Your Table
          </button>
          <button className="px-8 py-3 bg-accent/20 text-white/60 border border-accent rounded-sm hover:bg-accent/30 transition font-medium">
            View Menu
          </button>
        </div>
      </div>
    </section>
  );
}
