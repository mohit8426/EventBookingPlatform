import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Calendar, Users, TrendingUp, BarChart3, Plus, Eye, Edit2, Trash2,
  ChevronDown, Download, Mail, LayoutDashboard
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { useBookings } from "@/contexts/BookingContext";
import { events } from "@/data/events";
import { useToast } from "@/hooks/use-toast";

const OrganizerDashboard = () => {
  const { user } = useAuth();
  const { getAllBookings, getBookingsForEvent } = useBookings();
  const { toast } = useToast();
  const [view, setView] = useState<"overview" | "events" | "rsvps" | "create">("overview");
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [newEvent, setNewEvent] = useState({
    title: "", description: "", category: "tech", location: "", venue: "",
    date: "", time: "", endTime: "", capacity: 100, price: 0,
  });

  if (!user || (user.role !== "organizer" && user.role !== "admin")) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <LayoutDashboard className="mx-auto h-12 w-12 text-muted-foreground/40 mb-4" />
          <h1 className="font-display text-2xl font-bold mb-2">Organizer Access Required</h1>
          <p className="text-muted-foreground mb-6">Sign in as an organizer to access the dashboard.</p>
          <Link to="/auth"><Button className="rounded-full bg-primary text-primary-foreground">Sign In</Button></Link>
        </div>
        <Footer />
      </div>
    );
  }

  const allBookings = getAllBookings();
  const totalRSVPs = allBookings.filter((b) => b.status === "confirmed").length;
  const totalSeats = allBookings.filter((b) => b.status === "confirmed").reduce((sum, b) => sum + b.seats, 0);
  const totalRevenue = allBookings.filter((b) => b.status === "confirmed").reduce((sum, b) => sum + b.event.price * b.seats, 0);

  const stats = [
    { label: "Total Events", value: events.length, icon: Calendar, color: "text-primary bg-primary/10" },
    { label: "Total RSVPs", value: totalRSVPs, icon: Users, color: "text-teal bg-teal/10" },
    { label: "Seats Booked", value: totalSeats, icon: TrendingUp, color: "text-amber bg-amber/10" },
    { label: "Revenue", value: `$${totalRevenue.toLocaleString()}`, icon: BarChart3, color: "text-electric bg-electric/10" },
  ];

  const eventBookings = selectedEventId ? getBookingsForEvent(selectedEventId) : [];
  const selectedEvent = events.find((e) => e.id === selectedEventId);

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Event created! 🎉", description: `"${newEvent.title}" has been saved as a draft.` });
    setNewEvent({ title: "", description: "", category: "tech", location: "", venue: "", date: "", time: "", endTime: "", capacity: 100, price: 0 });
    setView("events");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-1">
              Organizer Dashboard
            </h1>
            <p className="text-muted-foreground">Welcome back, {user.name} 🎪</p>
          </motion.div>
          <Button onClick={() => setView("create")} className="rounded-full bg-primary text-primary-foreground mt-4 md:mt-0">
            <Plus className="h-4 w-4 mr-2" /> Create Event
          </Button>
        </div>

        {/* Navigation tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {([
            { key: "overview" as const, label: "Overview" },
            { key: "events" as const, label: "My Events" },
            { key: "rsvps" as const, label: "RSVPs" },
            { key: "create" as const, label: "Create Event" },
          ]).map((t) => (
            <button
              key={t.key}
              onClick={() => setView(t.key)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                view === t.key ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {view === t.key && (
                <motion.div
                  layoutId="dash-tab"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative z-10">{t.label}</span>
            </button>
          ))}
        </div>

        {/* Overview */}
        {view === "overview" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${stat.color} mb-3`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div className="font-display text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Recent bookings */}
            <h2 className="font-display text-xl font-semibold mb-4">Recent Bookings</h2>
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Event</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Booking Ref</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Seats</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allBookings.slice(0, 10).map((b) => (
                      <tr key={b.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 font-medium">{b.event.title}</td>
                        <td className="px-4 py-3 font-mono text-xs text-primary">{b.bookingRef}</td>
                        <td className="px-4 py-3">{b.seats}</td>
                        <td className="px-4 py-3">
                          <Badge className={`rounded-full border-none text-xs ${
                            b.status === "confirmed" ? "bg-teal/10 text-teal" : "bg-destructive/10 text-destructive"
                          }`}>
                            {b.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {new Date(b.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* Events list */}
        {view === "events" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            {events.map((event, i) => {
              const eventRSVPs = getBookingsForEvent(event.id);
              const totalBooked = eventRSVPs.reduce((s, b) => s + b.seats, 0);
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-2xl border border-border bg-card p-4 md:p-5 flex flex-col md:flex-row gap-4 items-start"
                >
                  <img src={event.image} alt={event.title} className="h-20 w-32 rounded-xl object-cover shrink-0" loading="lazy" />
                  <div className="flex-1">
                    <h3 className="font-display font-bold">{event.title}</h3>
                    <div className="text-sm text-muted-foreground mt-1">
                      {new Date(event.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} · {event.location}
                    </div>
                    <div className="flex items-center gap-3 mt-2 text-sm">
                      <span className="text-muted-foreground">{totalBooked}/{event.capacity} booked</span>
                      <Badge className={`rounded-full border-none text-xs ${event.isFree ? "bg-teal/10 text-teal" : "bg-primary/10 text-primary"}`}>
                        {event.isFree ? "Free" : `$${event.price}`}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full"
                      onClick={() => { setSelectedEventId(event.id); setView("rsvps"); }}
                    >
                      <Users className="h-4 w-4 mr-1" /> RSVPs
                    </Button>
                    <Link to={`/events/${event.slug}`}>
                      <Button variant="ghost" size="sm" className="rounded-full">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* RSVPs Management */}
        {view === "rsvps" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="mb-6">
              <label className="text-sm font-medium mb-2 block">Select Event</label>
              <select
                value={selectedEventId || ""}
                onChange={(e) => setSelectedEventId(e.target.value || null)}
                className="rounded-xl border border-border bg-card py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 max-w-sm"
              >
                <option value="">Choose an event...</option>
                {events.map((e) => (
                  <option key={e.id} value={e.id}>{e.title}</option>
                ))}
              </select>
            </div>

            {selectedEvent && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-xl font-semibold">
                    RSVPs for "{selectedEvent.title}"
                  </h2>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full"
                    onClick={() => toast({ title: "Export started", description: "CSV download will begin shortly." })}
                  >
                    <Download className="h-4 w-4 mr-1" /> Export CSV
                  </Button>
                </div>

                {eventBookings.length > 0 ? (
                  <div className="rounded-2xl border border-border bg-card overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-border bg-muted/50">
                            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Booking Ref</th>
                            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Seats</th>
                            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Booked On</th>
                            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {eventBookings.map((b) => (
                            <tr key={b.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                              <td className="px-4 py-3 font-mono text-xs text-primary">{b.bookingRef}</td>
                              <td className="px-4 py-3">{b.seats}</td>
                              <td className="px-4 py-3">
                                <Badge className="rounded-full border-none text-xs bg-teal/10 text-teal">
                                  {b.status}
                                </Badge>
                              </td>
                              <td className="px-4 py-3 text-muted-foreground">
                                {new Date(b.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                              </td>
                              <td className="px-4 py-3">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="rounded-full"
                                  onClick={() => toast({ title: "Email sent", description: "Confirmation resent." })}
                                >
                                  <Mail className="h-3.5 w-3.5" />
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center rounded-2xl border border-border bg-card">
                    <Users className="mx-auto h-10 w-10 text-muted-foreground/40 mb-3" />
                    <p className="text-muted-foreground">No RSVPs yet for this event</p>
                  </div>
                )}
              </>
            )}
          </motion.div>
        )}

        {/* Create Event Form */}
        {view === "create" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl">
            <h2 className="font-display text-xl font-semibold mb-6">Create New Event</h2>
            <form onSubmit={handleCreateEvent} className="space-y-5">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Event Title</label>
                <input
                  type="text"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  required
                  placeholder="Give your event a catchy name"
                  className="w-full rounded-xl border border-border bg-card py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Description</label>
                <textarea
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  required
                  rows={4}
                  placeholder="Tell people what your event is about..."
                  className="w-full rounded-xl border border-border bg-card py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Category</label>
                  <select
                    value={newEvent.category}
                    onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
                    className="w-full rounded-xl border border-border bg-card py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    <option value="tech">Tech</option>
                    <option value="music">Music</option>
                    <option value="art">Art</option>
                    <option value="wellness">Wellness</option>
                    <option value="food">Food & Drink</option>
                    <option value="networking">Networking</option>
                    <option value="photography">Photography</option>
                    <option value="workshop">Workshop</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Location</label>
                  <input
                    type="text"
                    value={newEvent.location}
                    onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                    required
                    placeholder="City, State"
                    className="w-full rounded-xl border border-border bg-card py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Venue</label>
                <input
                  type="text"
                  value={newEvent.venue}
                  onChange={(e) => setNewEvent({ ...newEvent, venue: e.target.value })}
                  required
                  placeholder="Venue name"
                  className="w-full rounded-xl border border-border bg-card py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Date</label>
                  <input
                    type="date"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                    required
                    className="w-full rounded-xl border border-border bg-card py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Start Time</label>
                  <input
                    type="time"
                    value={newEvent.time}
                    onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                    required
                    className="w-full rounded-xl border border-border bg-card py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">End Time</label>
                  <input
                    type="time"
                    value={newEvent.endTime}
                    onChange={(e) => setNewEvent({ ...newEvent, endTime: e.target.value })}
                    required
                    className="w-full rounded-xl border border-border bg-card py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Capacity</label>
                  <input
                    type="number"
                    value={newEvent.capacity}
                    onChange={(e) => setNewEvent({ ...newEvent, capacity: Number(e.target.value) })}
                    min={1}
                    required
                    className="w-full rounded-xl border border-border bg-card py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Price ($)</label>
                  <input
                    type="number"
                    value={newEvent.price}
                    onChange={(e) => setNewEvent({ ...newEvent, price: Number(e.target.value) })}
                    min={0}
                    className="w-full rounded-xl border border-border bg-card py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Set to 0 for a free event</p>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <Button type="submit" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-8">
                  Publish Event
                </Button>
                <Button type="button" variant="outline" className="rounded-full" onClick={() => toast({ title: "Saved as draft" })}>
                  Save Draft
                </Button>
              </div>
            </form>
          </motion.div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default OrganizerDashboard;
