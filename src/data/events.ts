import musicFestival from "@/assets/event-music-festival.jpg";
import techConference from "@/assets/event-tech-conference.jpg";
import artWorkshop from "@/assets/event-art-workshop.jpg";
import yogaRetreat from "@/assets/event-yoga-retreat.jpg";
import foodTasting from "@/assets/event-food-tasting.jpg";
import startupMeetup from "@/assets/event-startup-meetup.jpg";
import photography from "@/assets/event-photography.jpg";

export type EventCategory = "music" | "tech" | "art" | "wellness" | "food" | "networking" | "photography" | "workshop";

export interface EventData {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  category: EventCategory;
  location: string;
  venue: string;
  isOnline: boolean;
  date: string;
  time: string;
  endTime: string;
  image: string;
  capacity: number;
  spotsLeft: number;
  price: number;
  isFree: boolean;
  tags: string[];
  organizer: {
    name: string;
    avatar: string;
  };
  featured: boolean;
}

export const categories: { value: EventCategory; label: string; emoji: string }[] = [
  { value: "music", label: "Music", emoji: "🎵" },
  { value: "tech", label: "Tech", emoji: "💻" },
  { value: "art", label: "Art", emoji: "🎨" },
  { value: "wellness", label: "Wellness", emoji: "🧘" },
  { value: "food", label: "Food & Drink", emoji: "🍷" },
  { value: "networking", label: "Networking", emoji: "🤝" },
  { value: "photography", label: "Photography", emoji: "📸" },
  { value: "workshop", label: "Workshop", emoji: "🔧" },
];

export const events: EventData[] = [
  {
    id: "1",
    slug: "sunset-sounds-festival",
    title: "Sunset Sounds Festival",
    description: "An unforgettable evening of live music under the open sky with top artists and local talent.",
    longDescription: "Join us for a magical evening as the sun sets and the music takes over. Sunset Sounds Festival features an incredible lineup of artists spanning genres from indie rock to electronic. With multiple stages, gourmet food trucks, art installations, and a vibrant community of music lovers, this is the highlight of the summer season.\n\nExpect surprise guest performances, immersive light shows, and an atmosphere that will leave you dancing until the stars come out. Whether you're a festival veteran or a first-timer, Sunset Sounds promises an experience you'll never forget.",
    category: "music",
    location: "Austin, TX",
    venue: "Zilker Park Amphitheater",
    isOnline: false,
    date: "2026-07-15",
    time: "5:00 PM",
    endTime: "11:00 PM",
    image: musicFestival,
    capacity: 5000,
    spotsLeft: 1247,
    price: 89,
    isFree: false,
    tags: ["Outdoor", "Live Music", "Festival", "Summer"],
    organizer: { name: "SoundWave Productions", avatar: "🎶" },
    featured: true,
  },
  {
    id: "2",
    slug: "future-forward-tech-summit",
    title: "Future Forward Tech Summit",
    description: "Connect with industry leaders and explore the cutting edge of AI, Web3, and sustainable technology.",
    longDescription: "Future Forward is the premier technology conference bringing together the brightest minds in tech. Over two days, you'll experience keynotes from CEOs of Fortune 500 companies, hands-on workshops with emerging technologies, and networking opportunities that could change your career.\n\nTopics include artificial intelligence, blockchain applications, green technology, quantum computing, and the future of work. With over 50 speakers and 30 breakout sessions, there's something for every tech professional.",
    category: "tech",
    location: "San Francisco, CA",
    venue: "Moscone Center",
    isOnline: false,
    date: "2026-05-20",
    time: "9:00 AM",
    endTime: "6:00 PM",
    image: techConference,
    capacity: 2000,
    spotsLeft: 342,
    price: 299,
    isFree: false,
    tags: ["AI", "Web3", "Conference", "In-person"],
    organizer: { name: "TechVentures Inc.", avatar: "🚀" },
    featured: true,
  },
  {
    id: "3",
    slug: "creative-expressions-workshop",
    title: "Creative Expressions Workshop",
    description: "Unleash your inner artist in this beginner-friendly workshop with hands-on painting and mixed media.",
    longDescription: "Whether you've never held a paintbrush or you're looking to try a new medium, Creative Expressions is designed for everyone. Our experienced instructors will guide you through techniques in watercolor, acrylic, and mixed media, helping you discover your unique artistic voice.\n\nAll materials are provided, including premium paints, canvases, and specialty tools. You'll take home your finished pieces along with skills you can continue to develop. Light refreshments and wine are included.",
    category: "art",
    location: "Brooklyn, NY",
    venue: "The Art Loft Studio",
    isOnline: false,
    date: "2026-04-12",
    time: "2:00 PM",
    endTime: "5:00 PM",
    image: artWorkshop,
    capacity: 30,
    spotsLeft: 8,
    price: 65,
    isFree: false,
    tags: ["Beginner Friendly", "Hands-on", "Art", "Workshop"],
    organizer: { name: "Brooklyn Art Collective", avatar: "🎨" },
    featured: false,
  },
  {
    id: "4",
    slug: "morning-flow-yoga-retreat",
    title: "Morning Flow Yoga Retreat",
    description: "A rejuvenating weekend of yoga, meditation, and mindfulness in a beautiful garden setting.",
    longDescription: "Escape the hustle and join us for a transformative yoga retreat. Set in a lush private garden, this weekend experience includes daily yoga sessions for all levels, guided meditation, breathwork workshops, and organic farm-to-table meals.\n\nOur certified instructors specialize in Vinyasa, Hatha, and Restorative yoga. You'll leave feeling refreshed, centered, and equipped with practices you can bring into your daily life.",
    category: "wellness",
    location: "Sedona, AZ",
    venue: "Desert Bloom Retreat Center",
    isOnline: false,
    date: "2026-05-03",
    time: "7:00 AM",
    endTime: "12:00 PM",
    image: yogaRetreat,
    capacity: 40,
    spotsLeft: 15,
    price: 0,
    isFree: true,
    tags: ["Free", "Outdoor", "Wellness", "Beginner Friendly"],
    organizer: { name: "Mindful Living Co.", avatar: "🧘" },
    featured: true,
  },
  {
    id: "5",
    slug: "artisan-wine-and-dine-experience",
    title: "Artisan Wine & Dine Experience",
    description: "Indulge in a curated evening of gourmet dishes paired with world-class wines from local vineyards.",
    longDescription: "This exclusive wine and dine experience brings together award-winning chefs and renowned sommeliers for an evening of culinary delight. Each of the five courses is expertly paired with wines from boutique vineyards, accompanied by stories of origin and tasting notes.\n\nThe intimate setting in a historic wine cellar creates the perfect atmosphere for discovering new flavors and making connections with fellow food enthusiasts.",
    category: "food",
    location: "Napa Valley, CA",
    venue: "The Heritage Cellar",
    isOnline: false,
    date: "2026-06-08",
    time: "6:30 PM",
    endTime: "10:00 PM",
    image: foodTasting,
    capacity: 50,
    spotsLeft: 12,
    price: 150,
    isFree: false,
    tags: ["Fine Dining", "Wine", "Exclusive", "Gourmet"],
    organizer: { name: "Napa Culinary Society", avatar: "🍷" },
    featured: false,
  },
  {
    id: "6",
    slug: "founders-circle-networking-night",
    title: "Founders Circle Networking Night",
    description: "Meet fellow entrepreneurs, share ideas, and build meaningful connections in a relaxed setting.",
    longDescription: "Founders Circle is a curated networking event designed specifically for startup founders, early-stage entrepreneurs, and aspiring business leaders. Unlike typical networking events, we use structured icebreakers, themed discussion tables, and a 'speed meeting' format to ensure you make genuine connections.\n\nComplimentary drinks and appetizers are provided, along with a digital attendee directory so you can follow up with new contacts.",
    category: "networking",
    location: "Online",
    venue: "Virtual Event",
    isOnline: true,
    date: "2026-04-25",
    time: "7:00 PM",
    endTime: "9:30 PM",
    image: startupMeetup,
    capacity: 100,
    spotsLeft: 43,
    price: 0,
    isFree: true,
    tags: ["Free", "Online", "Startups", "Networking"],
    organizer: { name: "Startup Hub Community", avatar: "💡" },
    featured: true,
  },
  {
    id: "7",
    slug: "golden-hour-photography-walk",
    title: "Golden Hour Photography Walk",
    description: "Capture stunning landscape shots during golden hour with tips from professional photographers.",
    longDescription: "Join professional photographer Sarah Mitchell for a guided photography walk through some of the most scenic trails during the magical golden hour. You'll learn composition techniques, how to work with natural light, post-processing tips, and how to tell stories through your images.\n\nOpen to all skill levels — whether you're shooting on a DSLR or your smartphone. We'll end the session with a group review where Sarah will offer personalized feedback on your best shots.",
    category: "photography",
    location: "Denver, CO",
    venue: "Red Rocks Trail",
    isOnline: false,
    date: "2026-05-17",
    time: "5:30 PM",
    endTime: "8:00 PM",
    image: photography,
    capacity: 25,
    spotsLeft: 6,
    price: 45,
    isFree: false,
    tags: ["Outdoor", "Beginner Friendly", "Photography", "Nature"],
    organizer: { name: "Lens & Light Collective", avatar: "📷" },
    featured: false,
  },
];

export const getEventBySlug = (slug: string) => events.find((e) => e.slug === slug);
export const getFeaturedEvents = () => events.filter((e) => e.featured);
export const getEventsByCategory = (category: EventCategory) => events.filter((e) => e.category === category);
