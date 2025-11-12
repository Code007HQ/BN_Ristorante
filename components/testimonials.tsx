export default function Testimonials() {
  const testimonials = [
    {
      text: "The most authentic Italian experience outside of Italy. The pasta is perfection!",
      author: "Sarah M.",
      role: "Food Critic",
    },
    {
      text: "Romantic ambiance, impeccable service, and food that transports you to Tuscany.",
      author: "James & Emily R.",
      role: "Regular Guests",
    },
    {
      text: "Marco's cooking is pure artistry. Every visit is a celebration.",
      author: "Restaurant Review Weekly",
      role: "Publication",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-accent/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            What Our Guests Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 bg-background border border-accent/20 rounded-sm"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-accent text-xl">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-lg text-foreground/80 mb-6 italic">
                &quot;{testimonial.text}&quot;
              </p>
              <div>
                <p className="font-serif font-bold text-primary">
                  {testimonial.author}
                </p>
                <p className="text-foreground/60 text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
