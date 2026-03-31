import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { events, type EventData } from "@/data/events";

export interface Booking {
  id: string;
  eventId: string;
  userId: string;
  seats: number;
  status: "confirmed" | "waitlisted" | "cancelled";
  bookingRef: string;
  createdAt: string;
}

interface BookingContextType {
  bookings: Booking[];
  addBooking: (eventId: string, userId: string, seats: number) => Booking;
  cancelBooking: (bookingId: string) => void;
  getBookingsForUser: (userId: string) => (Booking & { event: EventData })[];
  getBookingsForEvent: (eventId: string) => Booking[];
  getAllBookings: () => (Booking & { event: EventData })[];
}

const BookingContext = createContext<BookingContextType | null>(null);

// Seed some demo bookings
const INITIAL_BOOKINGS: Booking[] = [
  { id: "b1", eventId: "1", userId: "u1", seats: 2, status: "confirmed", bookingRef: "EVT-0001-AX3K", createdAt: "2026-03-15T10:30:00Z" },
  { id: "b2", eventId: "4", userId: "u1", seats: 1, status: "confirmed", bookingRef: "EVT-0004-BQ7M", createdAt: "2026-03-20T14:15:00Z" },
  { id: "b3", eventId: "6", userId: "u1", seats: 1, status: "confirmed", bookingRef: "EVT-0006-CJ2N", createdAt: "2026-03-22T09:45:00Z" },
  { id: "b4", eventId: "2", userId: "u1", seats: 1, status: "cancelled", bookingRef: "EVT-0002-DL5P", createdAt: "2026-02-10T16:00:00Z" },
  { id: "b5", eventId: "3", userId: "u1", seats: 3, status: "confirmed", bookingRef: "EVT-0003-EH8R", createdAt: "2026-03-28T11:20:00Z" },
];

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const stored = localStorage.getItem("evently_bookings");
    return stored ? JSON.parse(stored) : INITIAL_BOOKINGS;
  });

  useEffect(() => {
    localStorage.setItem("evently_bookings", JSON.stringify(bookings));
  }, [bookings]);

  const addBooking = (eventId: string, userId: string, seats: number): Booking => {
    const booking: Booking = {
      id: `b${Date.now()}`,
      eventId,
      userId,
      seats,
      status: "confirmed",
      bookingRef: `EVT-${eventId.padStart(4, "0")}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [...prev, booking]);
    return booking;
  };

  const cancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: "cancelled" as const } : b))
    );
  };

  const getBookingsForUser = (userId: string) => {
    return bookings
      .filter((b) => b.userId === userId)
      .map((b) => ({ ...b, event: events.find((e) => e.id === b.eventId)! }))
      .filter((b) => b.event);
  };

  const getBookingsForEvent = (eventId: string) => {
    return bookings.filter((b) => b.eventId === eventId && b.status !== "cancelled");
  };

  const getAllBookings = () => {
    return bookings
      .map((b) => ({ ...b, event: events.find((e) => e.id === b.eventId)! }))
      .filter((b) => b.event);
  };

  return (
    <BookingContext.Provider value={{ bookings, addBooking, cancelBooking, getBookingsForUser, getBookingsForEvent, getAllBookings }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBookings = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBookings must be used within BookingProvider");
  return ctx;
};
