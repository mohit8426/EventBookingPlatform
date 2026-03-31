import { motion } from "framer-motion";
import { Search, Ticket, CalendarCheck, PartyPopper } from "lucide-react";

const steps = [
  { icon: Search, title: "Discover", description: "Browse events by category, location, or interest", color: "bg-primary/10 text-primary" },
  { icon: Ticket, title: "Book Your Spot", description: "RSVP instantly with our streamlined booking flow", color: "bg-teal/10 text-teal" },
  { icon: CalendarCheck, title: "Get Confirmed", description: "Receive your ticket confirmation via email", color: "bg-amber/10 text-amber" },
  { icon: PartyPopper, title: "Attend & Enjoy", description: "Show up and have an unforgettable experience", color: "bg-electric/10 text-electric" },
];

const HowItWorks = () => (
  <section className="py-20 bg-card">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          How It Works
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          From discovery to attendance in four simple steps
        </p>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-4">
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="text-center"
          >
            <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${step.color}`}>
              <step.icon className="h-6 w-6" />
            </div>
            <h3 className="font-display text-lg font-semibold mb-2">{step.title}</h3>
            <p className="text-sm text-muted-foreground">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
