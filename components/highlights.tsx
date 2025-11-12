export default function Highlights() {
  const highlights = [
    {
      title: "Farm-to-Table Fresh",
      description: "Locally sourced ingredients delivered daily",
      icon: "🌾",
    },
    {
      title: "Award-Winning Wine List",
      description: "Over 200 Italian wines curated by our sommelier",
      icon: "🍷",
    },
    {
      title: "Handcrafted Pasta",
      description: "Made fresh every morning in-house",
      icon: "🍝",
    },
    {
      title: "Intimate Atmosphere",
      description: "Perfect for romantic dinners and celebrations",
      icon: "✨",
    },
    {
      title: "Private Dining",
      description: "Exclusive space available for events up to 40 guests",
      icon: "🎉",
    },
  ];

  return (
    <section id="highlights" className="py-20 md:py-32 bg-accent/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            The Bella Notte Experience
          </h2>
          <p className="text-lg text-foreground/70">
            What sets us apart from other Italian restaurants
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="p-8 bg-background border border-accent/20 rounded-sm hover:border-accent/40 transition group"
            >
              <div className="text-4xl mb-4">{highlight.icon}</div>
              <h3 className="text-xl font-serif font-bold text-primary mb-2">
                {highlight.title}
              </h3>
              <p className="text-foreground/70">{highlight.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
