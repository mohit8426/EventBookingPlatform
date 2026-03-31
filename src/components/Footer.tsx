import { Ticket, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border bg-card">
    <div className="container mx-auto px-4 py-12">
      <div className="grid gap-8 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Ticket className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold">Evently</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Discover, create, and attend unforgettable events. Your next great experience starts here.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-3">Platform</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/events" className="hover:text-foreground transition-colors">Browse Events</Link></li>
            <li><span className="hover:text-foreground transition-colors cursor-pointer">Create Event</span></li>
            <li><span className="hover:text-foreground transition-colors cursor-pointer">Pricing</span></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><span className="hover:text-foreground transition-colors cursor-pointer">Help Center</span></li>
            <li><span className="hover:text-foreground transition-colors cursor-pointer">Contact Us</span></li>
            <li><span className="hover:text-foreground transition-colors cursor-pointer">Privacy Policy</span></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-3">Connect</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><span className="hover:text-foreground transition-colors cursor-pointer">Twitter / X</span></li>
            <li><span className="hover:text-foreground transition-colors cursor-pointer">Instagram</span></li>
            <li><span className="hover:text-foreground transition-colors cursor-pointer">LinkedIn</span></li>
          </ul>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>© 2026 Evently. All rights reserved.</span>
        <span className="inline-flex items-center gap-1">
          Made with <Heart className="h-3 w-3 text-primary fill-primary" /> for event lovers
        </span>
      </div>
    </div>
  </footer>
);

export default Footer;
