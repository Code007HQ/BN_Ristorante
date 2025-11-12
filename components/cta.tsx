export default function CTA() {
  return (
    <section
      id="contact"
      className="py-20 md:py-32 bg-background border-t border-accent/20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
          Ready for an Unforgettable Evening?
        </h2>
        <p className="text-lg text-foreground/80 mb-8 text-balance">
          Reserve your table today and discover why Bella Notte has become the
          city&apos;s most beloved Italian destination.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition font-medium">
            Book Now
          </button>
          <button className="px-8 py-3 bg-accent/20 text-accent border border-accent rounded-sm hover:bg-accent/30 transition font-medium">
            View Hours & Location
          </button>
        </div>

        {/* Contact Info */}
        <div className="grid md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-accent/20">
          <div>
            <p className="text-sm text-foreground/60 mb-2">PHONE</p>
            <a
              href="tel:+15558472960"
              className="text-lg font-serif text-primary hover:text-primary/80 transition"
            >
              +1 (555) 847-2960
            </a>
          </div>
          <div>
            <p className="text-sm text-foreground/60 mb-2">EMAIL</p>
            <a
              href="mailto:reservations@bellanotte.com"
              className="text-lg font-serif text-primary hover:text-primary/80 transition"
            >
              reservations@bellanotte.com
            </a>
          </div>
          <div>
            <p className="text-sm text-foreground/60 mb-2">ADDRESS</p>
            <p className="text-lg font-serif text-primary">
              458 Riverside Drive
              <br />
              Downtown District
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
