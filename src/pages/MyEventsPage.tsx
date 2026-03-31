import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MapPin, Clock, Ticket, XCircle, CalendarCheck, History } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { useBookings } from "@/contexts/BookingContext";
import { useToast } from "@/hooks/use-toast";

const MyEventsPage = () => {
  const { user } = useAuth();
  const { getBookingsForUser, cancelBooking } = useBookings();
  const { toast } = useToast();
  const [tab, setTab] = useState<"upcoming" | "past" | "cancelled">("upcoming");

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <CalendarCheck className="mx-auto h-12 w-12 text-muted-foreground/40 mb-4" />
          <h1 className="font-display text-2xl font-bold mb-2">Sign in to see your events</h1>
          <p className="text-muted-foreground mb-6">You need to be logged in to view your bookings.</p>
          <Link to="/auth">
            <Button className="rounded-full bg-primary text-primary-foreground">Sign In</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const allBookings = getBookingsForUser(user.id);
  const now = new Date();

  const upcoming = allBookings.filter((b) => b.status === "confirmed" && new Date(b.event.date) >= now);
  const past = allBookings.filter((b) => b.status === "confirmed" && new Date(b.event.date) < now);
  const cancelled = allBookings.filter((b) => b.status === "cancelled");

  const current = tab === "upcoming" ? upcoming : tab === "past" ? past : cancelled;

  const handleCancel = (bookingId: string, eventTitle: string) => {
    cancelBooking(bookingId);
    toast({ title: "Booking cancelled", description: `Your RSVP for "${eventTitle}" has been cancelled.` });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">My Events</h1>
          <p className="text-muted-foreground mb-8">Manage your bookings and RSVPs</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          {([
            { key: "upcoming" as const, label: "Upcoming", count: upcoming.length, icon: Calendar },
            { key: "past" as const, label: "Past", count: past.length, icon: History },
            { key: "cancelled" as const, label: "Cancelled", count: cancelled.length, icon: XCircle },
          ]).map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors flex items-center gap-1.5 ${
                tab === t.key ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === t.key && (
                <motion.div
                  layoutId="my-events-tab"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <t.icon className="h-4 w-4" />
                {t.label}
                <span className="rounded-full bg-background/20 px-1.5 text-xs">{t.count}</span>
              </span>
            </button>
          ))}
        </div>

        {/* Bookings list */}
        <AnimatePresence mode="wait">
          {current.length > 0 ? (
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {current.map((booking, i) => (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-2xl border border-border bg-card p-4 md:p-6 ticket-shadow"
                >
                  <div className="flex flex-col md:flex-row gap-4">
                    <Link to={`/events/${booking.event.slug}`} className="shrink-0">
                      <img
                        src={booking.event.image}
                        alt={booking.event.title}
                        loading="lazy"
                        className="h-24 w-36 rounded-xl object-cover"
                      />
                    </Link>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link to={`/events/${booking.event.slug}`} className="hover:text-primary transition-colors">
                            <h3 className="font-display text-lg font-bold">{booking.event.title}</h3>
                          </Link>
                          <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-muted-foreground">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5" />
                              {new Date(booking.event.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" />
                              {booking.event.time}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5" />
                              {booking.event.isOnline ? "Online" : booking.event.location}
                            </span>
                          </div>
                        </div>
                        <Badge
                          className={`rounded-full border-none ${
                            booking.status === "confirmed"
                              ? "bg-teal/10 text-teal"
                              : booking.status === "cancelled"
                              ? "bg-destructive/10 text-destructive"
                              : "bg-amber/10 text-amber"
                          }`}
                        >
                          {booking.status}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mt-3 text-sm">
                        <span className="inline-flex items-center gap-1 text-muted-foreground">
                          <Ticket className="h-3.5 w-3.5" />
                          {booking.seats} seat{booking.seats > 1 ? "s" : ""}
                        </span>
                        <span className="font-mono text-xs text-primary">{booking.bookingRef}</span>
                        {booking.status === "confirmed" && tab === "upcoming" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="rounded-full text-destructive hover:text-destructive hover:bg-destructive/10 ml-auto"
                            onClick={() => handleCancel(booking.id, booking.event.title)}
                          >
                            <XCircle className="h-4 w-4 mr-1" /> Cancel
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={`empty-${tab}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-20 text-center"
            >
              <CalendarCheck className="mx-auto h-12 w-12 text-muted-foreground/40 mb-4" />
              <h3 className="font-display text-xl font-semibold mb-2">
                {tab === "upcoming" ? "No upcoming events" : tab === "past" ? "No past events" : "No cancelled bookings"}
              </h3>
              <p className="text-muted-foreground mb-6">
                {tab === "upcoming" ? "Time to discover something new!" : "Check back later."}
              </p>
              {tab === "upcoming" && (
                <Link to="/events">
                  <Button className="rounded-full bg-primary text-primary-foreground">Explore Events</Button>
                </Link>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  );
};

export default MyEventsPage;
