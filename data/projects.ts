import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: 1,
    title: "Traker",
    subtitle: "Ride Booking & Driver Management",
    description:
      "A ride-booking app covering the full trip lifecycle — live map search, service selection (bike, auto, taxi, delivery, rental), fare estimation, and real-time ride tracking with driver details.",
    images: [
      "/images/traker/1-home-map.png",
      "/images/traker/2-promo.png",
      "/images/traker/3-ride-confirmed.png",
      "/images/traker/4-ride-booking.png",
    ],
    technologies: ["Flutter", "Firebase", "REST API", "Google Maps"],
    achievements: [
      "Live map-based pickup/drop-off search with fare estimation",
      "Multiple ride types: bike, auto, taxi, delivery, and rental",
      "Real-time ride tracking with driver and vehicle details",
    ],
    links: {
      appStore: "#",
      playStore: "#",
      github: "#",
    },
  },
  {
    id: 2,
    title: "VillaMate Pro",
    subtitle: "Hospitality & Guest Management",
    description:
      "A property management app for hosts and guests — hosts track properties and bookings from a dashboard, while guests get a digital welcome guide with WiFi details, house rules, amenities, and emergency contacts.",
    images: [
      "/images/villamate/1-landing.png",
      "/images/villamate/2-property-view.png",
      "/images/villamate/3-splash.png",
      "/images/villamate/4-guest-welcome.png",
      "/images/villamate/5-property-added.png",
    ],
    technologies: ["Flutter", "FlutterFlow", "Firestore", "Firebase"],
    achievements: [
      "Host dashboard with property and guest session overview",
      "Digital guest welcome guide: WiFi, house rules, amenities, emergency contacts",
      "One-tap property onboarding with confirmation flow",
    ],
    links: {
      appStore: "#",
      playStore: "#",
      github: "#",
    },
  },
  {
    id: 3,
    title: "Team Up",
    subtitle: "Sports Team & Player Networking",
    description:
      "A networking app for athletes — connect with players, coaches, and referees, build a skill-tagged player profile with achievements, and create or join teams and tournaments by sport.",
    images: [
      "/images/teamup/1-dashboard.png",
      "/images/teamup/2-profile.png",
      "/images/teamup/3-team.png",
      "/images/teamup/4-interests.png",
    ],
    technologies: ["Flutter", "Firebase"],
    achievements: [
      "Player profiles with skill level, position, and achievement history",
      "Team creation and management with member invites",
      "Discovery across players, coaches, referees, matches, and tournaments",
    ],
    links: {
      appStore: "#",
      playStore: "#",
      github: "#",
    },
  },
  {
    id: 4,
    title: "ChadWallet",
    subtitle: "Crypto & Memecoin Trading",
    description:
      "A crypto trading app for tracking holdings and discovering memecoins — live portfolio value, a KOL trade feed for following top traders, one-tap memecoin launches, and secure deposits via MoonPay.",
    images: [
      "/images/chadwallet/1-portfolio.png",
      "/images/chadwallet/2-discover.png",
      "/images/chadwallet/3-launch.png",
      "/images/chadwallet/4-search.png",
      "/images/chadwallet/5-deposit.png",
    ],
    technologies: ["Flutter", "Solana", "REST API"],
    achievements: [
      "Real-time portfolio tracking with holdings and value charts",
      "Live KOL trade feed to follow top traders' moves",
      "One-tap memecoin launch and secure MoonPay deposits",
    ],
    links: {
      appStore: "#",
      playStore: "#",
      github: "#",
    },
  },
  {
    id: 5,
    title: "eLupi Haler",
    subtitle: "Smart Inhaler Companion",
    description:
      "A respiratory health companion app that pairs with a smart inhaler — medication scheduling, adherence reports, and in-app training videos to help users manage their condition.",
    images: [
      "/images/elupihaler/1-hero.png",
      "/images/elupihaler/2-home.png",
      "/images/elupihaler/3-reports.png",
      "/images/elupihaler/4-medication.png",
      "/images/elupihaler/5-training.png",
    ],
    technologies: ["Flutter", "Bluetooth", "Firebase"],
    achievements: [
      "Daily medication scheduling with dose reminders",
      "Adherence reports with daily/weekly/monthly calendar views",
      "Built-in inhaler technique training videos",
    ],
    links: {
      appStore: "#",
      playStore: "#",
      github: "#",
    },
  },
  {
    id: 6,
    title: "F4Fish",
    subtitle: "Fresh Seafood Delivery",
    description:
      "An e-commerce app connecting fishermen directly to customers — browse fresh catch by category, add to cart, and get same-day delivery straight from the boat to the doorstep.",
    images: [
      "/images/f4fish/1-hero.png",
      "/images/f4fish/2-splash.png",
      "/images/f4fish/3-onboarding.png",
      "/images/f4fish/4-categories.png",
      "/images/f4fish/5-cart.png",
    ],
    technologies: ["Flutter", "Firebase", "Payment Gateway"],
    achievements: [
      "Category browsing: whole fish, steaks, prawns, curry cuts, combos",
      "Direct-from-fisherman sourcing with same-day delivery",
      "Cart with promo codes and loyalty coin redemption",
    ],
    links: {
      appStore: "#",
      playStore: "#",
      github: "#",
    },
  },
];
