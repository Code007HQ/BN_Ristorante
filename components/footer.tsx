import { Facebook, Instagram, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-2">Bella Notte</h3>
            <p className="text-primary-foreground/70 text-sm">
              Where every night is beautiful
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-accent transition">
                  Menu
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Reservations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Private Events
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Gift Cards
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif font-bold mb-4">Hours</h4>
            <p className="text-sm text-primary-foreground/70">
              Tuesday - Sunday
              <br />
              5:00 PM - 11:00 PM
              <br />
              <span className="text-xs">Closed Mondays</span>
            </p>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif font-bold mb-4">Newsletter</h4>
            <p className="text-sm text-primary-foreground/70 mb-4">
              Join our mailing list for exclusive offers
            </p>
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-3 py-2 bg-primary-foreground/10 border border-primary-foreground/20 rounded-sm text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        {/* Social & Bottom */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex gap-4 mb-4 md:mb-0">
            <a
              href="#"
              className="p-2 bg-primary-foreground/10 rounded-sm hover:bg-accent hover:text-primary transition"
            >
              <Facebook size={20} />
            </a>
            <a
              href="#"
              className="p-2 bg-primary-foreground/10 rounded-sm hover:bg-accent hover:text-primary transition"
            >
              <Instagram size={20} />
            </a>
            <a
              href="#"
              className="p-2 bg-primary-foreground/10 rounded-sm hover:bg-accent hover:text-primary transition"
            >
              <MapPin size={20} />
            </a>
          </div>
          <p className="text-sm text-primary-foreground/60">
            © 2025 Bella Notte Ristorante. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
