import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Calendar, Clock, MapPin, Users, Share2, Heart, ExternalLink, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getEventBySlug } from "@/data/events";
import { useAuth } from "@/contexts/AuthContext";
import { useBookings } from "@/contexts/BookingContext";
import { useToast } from "@/hooks/use-toast";

const EventDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const event = getEventBySlug(slug || "");
  const [rsvpSuccess, setRsvpSuccess] = useState(false);
  const [seats, setSeats] = useState(1);
  const [bookingRef, setBookingRef] = useState("");
  const { user } = useAuth();
  const { addBooking } = useBookings();
  const { toast } = useToast();
  const navigate = useNavigate();

  if (!event) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-display text-3xl font-bold mb-4">Event Not Found</h1>
          <p className="text-muted-foreground mb-6">The event you're looking for doesn't exist.</p>
          <Link to="/events">
            <Button className="rounded-full">Browse Events</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const spotsPercent = ((event.capacity - event.spotsLeft) / event.capacity) * 100;
  const dateObj = new Date(event.date);
  const formattedDate = dateObj.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleRSVP = () => {
    if (!user) {
      toast({ title: "Please sign in", description: "You need an account to RSVP.", variant: "destructive" });
      navigate("/auth");
      return;
    }
    const booking = addBooking(event!.id, user.id, seats);
    setBookingRef(booking.bookingRef);
    setRsvpSuccess(true);
    toast({ title: "Booking confirmed! 🎉" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <div className="relative h-64 md:h-96 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="h-full w-full object-cover"
          width={1280}
          height={720}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute top-4 left-4">
          <Link to="/events">
            <Button variant="ghost" className="rounded-full bg-card/80 backdrop-blur-sm hover:bg-card">
              <ArrowLeft className="h-4 w-4 mr-1" /> Back
            </Button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-20 relative z-10 pb-20">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge className="rounded-full bg-primary/10 text-primary border-none">
                  {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                </Badge>
                {event.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="rounded-full">
                    {tag}
                  </Badge>
                ))}
              </div>

              <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
                {event.title}
              </h1>

              <div className="flex items-center gap-4 mb-8 text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 text-sm">
                  <span className="text-lg">{event.organizer.avatar}</span>
                  {event.organizer.name}
                </span>
              </div>

              {/* Info cards */}
              <div className="grid gap-4 sm:grid-cols-2 mb-8">
                <div className="flex items-start gap-3 rounded-xl border border-border p-4">
                  <Calendar className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">{formattedDate}</div>
                    <div className="text-sm text-muted-foreground">{event.time} — {event.endTime}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-border p-4">
                  <MapPin className="h-5 w-5 text-teal mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">{event.venue}</div>
                    <div className="text-sm text-muted-foreground">
                      {event.isOnline ? "Virtual Event" : event.location}
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="font-display text-xl font-semibold mb-4">About This Event</h2>
                <div className="prose prose-gray max-w-none">
                  {event.longDescription.split("\n\n").map((p, i) => (
                    <p key={i} className="text-muted-foreground leading-relaxed mb-4">
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              {/* Share */}
              <div className="flex gap-3">
                <Button variant="outline" className="rounded-full">
                  <Share2 className="h-4 w-4 mr-2" /> Share Event
                </Button>
                <Button variant="outline" className="rounded-full">
                  <Heart className="h-4 w-4 mr-2" /> Save
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Booking Panel */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-24"
            >
              <div className="rounded-2xl border border-border bg-card p-6 ticket-shadow">
                <AnimatePresence mode="wait">
                  {rsvpSuccess ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-6"
                    >
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-teal/10">
                        <CheckCircle2 className="h-8 w-8 text-teal" />
                      </div>
                      <h3 className="font-display text-xl font-bold mb-2">You're In! 🎉</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Your RSVP for {seats} seat{seats > 1 ? "s" : ""} has been confirmed.
                        A confirmation email will be sent shortly.
                      </p>
                      <div className="rounded-xl bg-muted p-4 text-left text-sm mb-4">
                        <div className="font-medium mb-1">{event.title}</div>
                        <div className="text-muted-foreground">{formattedDate}</div>
                        <div className="text-muted-foreground">{event.time} — {event.endTime}</div>
                        <div className="text-muted-foreground">{event.isOnline ? "Online" : event.venue}</div>
                        <div className="mt-2 font-mono text-xs text-primary">
                          Booking Ref: {bookingRef}
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        className="rounded-full w-full"
                        onClick={() => setRsvpSuccess(false)}
                      >
                        Book More Seats
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <div className="text-center mb-6">
                        <div className="font-display text-3xl font-bold text-foreground">
                          {event.isFree ? "Free" : `$${event.price}`}
                        </div>
                        <div className="text-sm text-muted-foreground">per person</div>
                      </div>

                      {/* Capacity */}
                      <div className="mb-6">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="inline-flex items-center gap-1 text-muted-foreground">
                            <Users className="h-4 w-4" />
                            {event.spotsLeft} spots remaining
                          </span>
                          <span className="text-muted-foreground">{Math.round(spotsPercent)}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-primary to-amber transition-all"
                            style={{ width: `${spotsPercent}%` }}
                          />
                        </div>
                      </div>

                      {/* Seats */}
                      <div className="mb-6">
                        <label className="text-sm font-medium mb-2 block">Number of Seats</label>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setSeats(Math.max(1, seats - 1))}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-muted transition-colors text-lg"
                          >
                            −
                          </button>
                          <span className="font-display text-xl font-bold w-8 text-center">{seats}</span>
                          <button
                            onClick={() => setSeats(Math.min(10, seats + 1))}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-muted transition-colors text-lg"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Total */}
                      {!event.isFree && (
                        <div className="flex justify-between items-center py-3 border-t border-b border-border mb-6 text-sm">
                          <span className="text-muted-foreground">Total</span>
                          <span className="font-display text-xl font-bold">${event.price * seats}</span>
                        </div>
                      )}

                      <Button
                        onClick={handleRSVP}
                        className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 text-base font-semibold"
                      >
                        {event.isFree ? "RSVP Now" : "Book Tickets"}
                      </Button>

                      <p className="text-xs text-muted-foreground text-center mt-3">
                        Free cancellation up to 24 hours before the event
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default EventDetailPage;
