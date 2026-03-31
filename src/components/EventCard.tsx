import { motion } from "framer-motion";
import { Calendar, MapPin, Users, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import type { EventData } from "@/data/events";

interface EventCardProps {
  event: EventData;
  index?: number;
}

const EventCard = ({ event, index = 0 }: EventCardProps) => {
  const spotsPercent = ((event.capacity - event.spotsLeft) / event.capacity) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group"
    >
      <Link to={`/events/${event.slug}`} className="block">
        <div className="relative overflow-hidden rounded-2xl bg-card ticket-shadow transition-shadow duration-300 group-hover:ticket-hover-shadow">
          {/* Ticket perforation effect on the side */}
          <div className="absolute right-0 top-0 bottom-0 w-4 z-10 ticket-perforation" 
               style={{ backgroundPosition: "right center" }} />
          
          {/* Image */}
          <div className="relative h-48 overflow-hidden">
            <img
              src={event.image}
              alt={event.title}
              loading="lazy"
              width={1280}
              height={720}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
            
            {/* Date block - ticket style */}
            <div className="absolute top-3 left-3 rounded-xl bg-card/95 backdrop-blur-sm px-3 py-2 text-center">
              <div className="text-xs font-medium text-muted-foreground uppercase">
                {new Date(event.date).toLocaleString("en", { month: "short" })}
              </div>
              <div className="text-xl font-display font-bold text-foreground">
                {new Date(event.date).getDate()}
              </div>
            </div>

            {/* Price badge */}
            <div className="absolute top-3 right-6">
              <Badge variant={event.isFree ? "secondary" : "default"} className={event.isFree ? "bg-teal text-primary-foreground border-none" : "bg-primary text-primary-foreground border-none"}>
                {event.isFree ? "Free" : `$${event.price}`}
              </Badge>
            </div>

            {/* Tags */}
            <div className="absolute bottom-3 left-3 flex gap-1.5 flex-wrap">
              {event.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-card/80 backdrop-blur-sm px-2.5 py-0.5 text-xs font-medium text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-5 pr-8">
            <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {event.time}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {event.isOnline ? "Online" : event.location}
              </span>
            </div>

            <h3 className="font-display text-lg font-bold text-foreground mb-1.5 line-clamp-1 group-hover:text-primary transition-colors">
              {event.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
              {event.description}
            </p>

            {/* Capacity bar */}
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
              <span className="inline-flex items-center gap-1">
                <Users className="h-3 w-3" />
                {event.spotsLeft} spots left
              </span>
              <span>{Math.round(spotsPercent)}% filled</span>
            </div>
            <div className="h-1.5 rounded-full bg-muted overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary to-amber"
                initial={{ width: 0 }}
                animate={{ width: `${spotsPercent}%` }}
                transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
              />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default EventCard;
