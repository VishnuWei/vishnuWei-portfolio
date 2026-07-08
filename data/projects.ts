import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: 1,
    title: "Traker",
    subtitle: "Ride Booking & Driver Management",
    description:
      "A dual-app ride-booking ecosystem (passenger + driver) with live ride requests, GPS routing, fare estimation, and a driver earnings dashboard — architected for real-time sync at Uber-scale.",
    images: [
      "/images/traker/1-home-map.png",
      "/images/traker/2-promo.png",
      "/images/traker/3-ride-confirmed.png",
      "/images/traker/4-ride-booking.png",
    ],
    technologies: ["Flutter", "WebSocket", "Google Maps", "Firebase", "Razorpay"],
    achievements: [
      "WebSocket real-time sync across passenger, driver, and dispatch states",
      "Battery-optimized GPS with adaptive location intervals",
      "Offline-resilient trip state machine with multi-vehicle type and bidding engine",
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
    subtitle: "Sports Community Platform",
    description:
      "A centralized platform connecting players, coaches, referees, and organizers — replacing fragmented WhatsApp groups and spreadsheets with real-time updates, tournament management, achievement tracking, and content sharing.",
    images: [
      "/images/teamup/1-dashboard.png",
      "/images/teamup/2-profile.png",
      "/images/teamup/3-team.png",
      "/images/teamup/4-interests.png",
    ],
    technologies: ["Flutter", "Firebase", "FCM"],
    achievements: [
      "Team management, tournament systems, and achievement tracking",
      "Real-time notifications and in-app video content sharing",
      "Player profiles with skill level, position, and achievement history",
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
    subtitle: "Healthcare & Medication Adherence",
    description:
      "A healthcare platform for patients with chronic respiratory conditions — medication scheduling, training modules, adherence analytics, and smart reminders, built offline-first for reliable day-to-day use.",
    images: [
      "/images/elupihaler/1-hero.png",
      "/images/elupihaler/2-home.png",
      "/images/elupihaler/3-reports.png",
      "/images/elupihaler/4-medication.png",
      "/images/elupihaler/5-training.png",
    ],
    technologies: ["Flutter", "SQLite", "Firebase"],
    achievements: [
      "Offline-first architecture with 100% offline capability and background sync",
      "Smart reminder system driving 3x daily active engagement",
      "Adherence analytics showing 75% average medication adherence",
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
