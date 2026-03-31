import { motion } from "framer-motion";
import { categories, type EventCategory } from "@/data/events";

interface CategoryFilterProps {
  selected: EventCategory | "all";
  onSelect: (cat: EventCategory | "all") => void;
}

const CategoryFilter = ({ selected, onSelect }: CategoryFilterProps) => (
  <div className="flex flex-wrap gap-2">
    <button
      onClick={() => onSelect("all")}
      className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
        selected === "all" ? "text-primary-foreground" : "text-foreground hover:bg-muted"
      }`}
    >
      {selected === "all" && (
        <motion.div
          layoutId="cat-pill"
          className="absolute inset-0 rounded-full bg-primary"
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
        />
      )}
      <span className="relative z-10">All Events</span>
    </button>
    {categories.map((cat) => (
      <button
        key={cat.value}
        onClick={() => onSelect(cat.value)}
        className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
          selected === cat.value ? "text-primary-foreground" : "text-foreground hover:bg-muted"
        }`}
      >
        {selected === cat.value && (
          <motion.div
            layoutId="cat-pill"
            className="absolute inset-0 rounded-full bg-primary"
            transition={{ type: "spring", stiffness: 500, damping: 35 }}
          />
        )}
        <span className="relative z-10">
          {cat.emoji} {cat.label}
        </span>
      </button>
    ))}
  </div>
);

export default CategoryFilter;
