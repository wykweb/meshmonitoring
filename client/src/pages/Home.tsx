/**
 * Home.tsx — Mesh Monitoring Landing Page
 * Design: "Radio Dark" — Dark Prestige / Operational Intelligence
 * Colors: Deep charcoal bg, electric blue (#3b82f6) + cyan (#06b6d4) accents
 * Typography: Outfit (display/body) + Fira Code (mono/technical)
 * Cards: Glassmorphism with hover glow, staggered fade-up entrance
 */

import { useEffect, useRef, useState } from "react";
import AlbertaMeshBanner from "@/components/AlbertaMeshBanner";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ServiceCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  url: string;
  badge: string;
  badgeColor: "blue" | "cyan" | "green" | "emerald" | "violet" | "amber" | "rose" | "sky" | "teal" | "orange" | "indigo";
  icon?: React.ReactNode;
  tag: string;
  note?: string;
  noteUrl?: string;
  note2?: string;
  note2Url?: string;
  qrCode?: string;
  qrLink?: string;
  qrCaption?: string;
  addedAt?: string;    // ISO date string e.g. "2026-04-03"
  verifiedAt?: string; // ISO date string e.g. "2026-04-06"
}

const HERO_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663459784497/HNPJdRREoZxPBHo4cuB8dc/hero-bg-Cs5iT7R4yzJ86WeRFfbGvE.webp";

// ─── SVG Icons ────────────────────────────────────────────────────────────────

function RadioIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
      <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" />
      <circle cx="12" cy="12" r="2" />
      <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" />
      <path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" />
    </svg>
  );
}

function FirehoseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function NetworkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="16" y="16" width="6" height="6" rx="1" />
      <rect x="2" y="16" width="6" height="6" rx="1" />
      <rect x="9" y="2" width="6" height="6" rx="1" />
      <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
      <path d="M12 12V8" />
    </svg>
  );
}

function AnalyzerIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-3 3" />
    </svg>
  );
}

function BotIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 8V4H8" />
      <rect width="16" height="12" x="4" y="8" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <path d="M15 13v2" />
      <path d="M9 13v2" />
    </svg>
  );
}

function DashboardIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

function BookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  );
}

function HeartbeatIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-2.5l-2 7-4-14-2 7H2" />
    </svg>
  );
}

function TreeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 14c.83-1.17 1-2.5 1-3.5C18 6.91 15.31 4 12 4S6 6.91 6 10.5c0 1 .17 2.33 1 3.5" />
      <path d="M12 14v8" />
      <path d="M9 18h6" />
      <path d="M14.5 10.5C14 12 13 13 12 13s-2-1-2.5-2.5" />
    </svg>
  );
}

function LinkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function MapIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </svg>
  );
}

function MessageSquareIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
// ─── Badge / style maps ───────────────────────────────────────────────────────

const badgeStyles: Record<ServiceCard["badgeColor"], string> = {
  blue:    "bg-blue-500/15 text-blue-300 border border-blue-500/25",
  cyan:    "bg-cyan-500/15 text-cyan-300 border border-cyan-500/25",
  green:   "bg-emerald-500/15 text-emerald-300 border border-emerald-500/25",
  emerald: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/25",
  violet:  "bg-violet-500/15 text-violet-300 border border-violet-500/25",
  amber:   "bg-amber-500/15 text-amber-300 border border-amber-500/25",
  rose:    "bg-rose-500/15 text-rose-300 border border-rose-500/25",
  sky:     "bg-sky-500/15 text-sky-300 border border-sky-500/25",
  teal:    "bg-teal-500/15 text-teal-300 border border-teal-500/25",
  orange:  "bg-orange-500/15 text-orange-300 border border-orange-500/25",
  indigo:  "bg-indigo-500/15 text-indigo-300 border border-indigo-500/25",
};

const iconBgStyles: Record<ServiceCard["badgeColor"], string> = {
  blue:    "bg-blue-500/15 text-blue-400",
  cyan:    "bg-cyan-500/15 text-cyan-400",
  green:   "bg-emerald-500/15 text-emerald-400",
  emerald: "bg-emerald-500/15 text-emerald-400",
  violet:  "bg-violet-500/15 text-violet-400",
  amber:   "bg-amber-500/15 text-amber-400",
  rose:    "bg-rose-500/15 text-rose-400",
  sky:     "bg-sky-500/15 text-sky-400",
  teal:    "bg-teal-500/15 text-teal-400",
  orange:  "bg-orange-500/15 text-orange-400",
  indigo:  "bg-indigo-500/15 text-indigo-400",
};

const glowStyles: Record<ServiceCard["badgeColor"], string> = {
  blue:    "group-hover:shadow-[0_0_30px_oklch(0.6_0.2_250/0.2)]",
  cyan:    "group-hover:shadow-[0_0_30px_oklch(0.72_0.18_210/0.2)]",
  green:   "group-hover:shadow-[0_0_30px_oklch(0.7_0.18_160/0.2)]",
  emerald: "group-hover:shadow-[0_0_30px_oklch(0.7_0.18_160/0.2)]",
  violet:  "group-hover:shadow-[0_0_30px_oklch(0.65_0.2_290/0.2)]",
  amber:   "group-hover:shadow-[0_0_30px_oklch(0.75_0.18_80/0.2)]",
  rose:    "group-hover:shadow-[0_0_30px_oklch(0.65_0.2_15/0.2)]",
  sky:     "group-hover:shadow-[0_0_30px_oklch(0.7_0.18_230/0.2)]",
  teal:    "group-hover:shadow-[0_0_30px_oklch(0.7_0.15_185/0.2)]",
  orange:  "group-hover:shadow-[0_0_30px_oklch(0.72_0.18_55/0.2)]",
  indigo:  "group-hover:shadow-[0_0_30px_oklch(0.6_0.2_270/0.2)]",
};

const borderHoverStyles: Record<ServiceCard["badgeColor"], string> = {
  blue:    "group-hover:border-blue-500/50",
  cyan:    "group-hover:border-cyan-500/50",
  green:   "group-hover:border-emerald-500/50",
  emerald: "group-hover:border-emerald-500/50",
  violet:  "group-hover:border-violet-500/50",
  amber:   "group-hover:border-amber-500/50",
  rose:    "group-hover:border-rose-500/50",
  sky:     "group-hover:border-sky-500/50",
  teal:    "group-hover:border-teal-500/50",
  orange:  "group-hover:border-orange-500/50",
  indigo:  "group-hover:border-indigo-500/50",
};

const openTextStyles: Record<ServiceCard["badgeColor"], string> = {
  blue:    "text-blue-400 group-hover:text-blue-300",
  cyan:    "text-cyan-400 group-hover:text-cyan-300",
  green:   "text-emerald-400 group-hover:text-emerald-300",
  emerald: "text-emerald-400 group-hover:text-emerald-300",
  violet:  "text-violet-400 group-hover:text-violet-300",
  amber:   "text-amber-400 group-hover:text-amber-300",
  rose:    "text-rose-400 group-hover:text-rose-300",
  sky:     "text-sky-400 group-hover:text-sky-300",
  teal:    "text-teal-400 group-hover:text-teal-300",
  orange:  "text-orange-400 group-hover:text-orange-300",
  indigo:  "text-indigo-400 group-hover:text-indigo-300",
};

// ─── Service data ─────────────────────────────────────────────────────────────

const coreServices: ServiceCard[] = [
  {
    id: "potatomesh",
    title: "PotatoMesh",
    subtitle: "Federated Node Dashboard — Meshtastic & MeshCore",
    description:
      "A federated, Meshtastic & MeshCore node dashboard for your local community. No MQTT clutter, just local LoRa. Self-hostable community dashboard that federates with other PotatoMesh instances across Canada and the USA.",
    url: "https://potato.meshradionetworks.com/",
    badge: "Firehose",
    badgeColor: "amber",
    icon: <FirehoseIcon className="w-6 h-6" />,
    tag: "potato.meshradionetworks.com",
    note: "Open PotatoMesh",
    noteUrl: "https://potato.meshradionetworks.com/",
    addedAt: "2026-07-04",
    verifiedAt: "2026-07-04",
  },
  {
    id: "potatomesh-yyc",
    title: "PotatoMesh — YYC Calgary",
    subtitle: "Calgary, Alberta, Canada — Local LoRa Node Map",
    description:
      "PotatoMesh regional instance for the YYC Calgary mesh community. Displays a live local LoRa node map for Calgary and surrounding Alberta area. Federated with the broader PotatoMesh network — no MQTT, just local LoRa data.",
    url: "https://potato.meshradionetworks.com/map",
    badge: "Firehose",
    badgeColor: "amber",
    icon: <MapPinIcon className="w-6 h-6" />,
    tag: "potato.meshradionetworks.com",
    note: "Open YYC Node Map",
    noteUrl: "https://potato.meshradionetworks.com/map",
    addedAt: "2026-07-04",
    verifiedAt: "2026-07-04",
  },
  {
    id: "alberta-meshcore",
    title: "Alberta MeshCore",
    subtitle: "AlbertaMesh.ca — Calgary, Edmonton & Alberta",
    description:
      "Community-supported project helping people across Calgary, Edmonton and Alberta build resilient, long-range text communication networks using affordable LoRa radio hardware. The hub for all Alberta MeshCore regional communities.",
    url: "https://albertamesh.ca/",
    badge: "Community",
    badgeColor: "green",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "albertamesh.ca",
    note: "Open AlbertaMesh.ca",
    noteUrl: "https://albertamesh.ca/",
    addedAt: "2026-07-19",
    verifiedAt: "2026-07-19",
  },
  {
    id: "calgary-meshcore",
    title: "Calgary MeshCore",
    subtitle: "Calgary, Alberta — Initial Launch Region",
    description:
      "Calgary is the initial launch region for Alberta MeshCore (AlbertaMesh.ca). Join the Calgary MeshCore community to connect with local nodes, rooms, and operators across the city.",
    url: "https://albertamesh.ca/calgary/",
    badge: "Community",
    badgeColor: "green",
    icon: <MapPinIcon className="w-6 h-6" />,
    tag: "albertamesh.ca",
    note: "Open Calgary MeshCore",
    noteUrl: "https://albertamesh.ca/calgary/",
    addedAt: "2026-07-19",
    verifiedAt: "2026-07-19",
  },
  {
    id: "edmonton-meshcore",
    title: "Edmonton MeshCore",
    subtitle: "Edmonton, Alberta — Second Regional Community",
    description:
      "Edmonton is the second regional MeshCore community within the Alberta MeshCore network. Connect with Edmonton-area nodes, rooms, and operators on the AlbertaMesh.ca network.",
    url: "https://albertamesh.ca/edmonton/",
    badge: "Community",
    badgeColor: "green",
    icon: <MapPinIcon className="w-6 h-6" />,
    tag: "albertamesh.ca",
    note: "Open Edmonton MeshCore",
    noteUrl: "https://albertamesh.ca/edmonton/",
    addedAt: "2026-07-19",
    verifiedAt: "2026-07-19",
  },
  {
    id: "yegmesh",
    title: "YEG Mesh — Edmonton",
    subtitle: "Edmonton Mesh Network Community — yegmesh.ca",
    description:
      "Edmonton Mesh Network Community. Edmonton runs MeshCore — if you're new and undecided, start with MeshCore, that's where the local nodes, rooms, and operators are. Getting started guide for new Edmonton mesh users.",
    url: "https://yegmesh.ca/p/getting-started",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "yegmesh.ca",
    note: "Getting Started Guide",
    noteUrl: "https://yegmesh.ca/p/getting-started",
    addedAt: "2026-07-19",
    verifiedAt: "2026-07-19",
  },
  {
    id: "waev-app",
    title: "WAEV — Calgary MeshCore Live Map",
    subtitle: "Real-Time Telemetry Platform — MeshCore Radio Networks",
    description:
      "WAEV is a real-time telemetry platform for MeshCore radio networks. Helps operators understand mesh traffic, monitor network health, and optimize coverage — all without compromising operator privacy. Live map centred on Calgary.",
    url: "https://waev.app/#/live-map/@51.08967,-114.04690,9.23z",
    badge: "Map",
    badgeColor: "violet",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "waev.app",
    note: "Open WAEV Live Map",
    noteUrl: "https://waev.app/#/live-map/@51.08967,-114.04690,9.23z",
    addedAt: "2026-07-19",
    verifiedAt: "2026-07-19",
  },
  {
    id: "meshrank-net",
    title: "MeshRank.net — Calgary Chat",
    subtitle: "MeshCore Network Rankings — Chat Channel",
    description:
      "MeshRank.net provides network rankings and analytics for MeshCore communities. View Calgary chat channel activity, node rankings, and network statistics. Track operator performance and mesh health across the Alberta network.",
    url: "https://www.meshrank.net/?channel=chat",
    badge: "Map",
    badgeColor: "violet",
    icon: <AnalyzerIcon className="w-6 h-6" />,
    tag: "meshrank.net",
    note: "Open MeshRank Chat",
    noteUrl: "https://www.meshrank.net/?channel=chat",
    addedAt: "2026-07-19",
    verifiedAt: "2026-07-19",
  },
  {
    id: "corecomms-net",
    title: "CoreComms.net — Calgary Packets",
    subtitle: "Calgary MeshCore Packet Monitor — corecomms.net",
    description:
      "CoreComms.net live packet monitor for the Calgary MeshCore network. View real-time packet activity, message traffic, and node telemetry across the Calgary mesh. A community tool for monitoring MeshCore network health.",
    url: "https://corecomms.net/packets",
    badge: "Firehose",
    badgeColor: "blue",
    icon: <FirehoseIcon className="w-6 h-6" />,
    tag: "corecomms.net",
    note: "Open Packet Monitor",
    noteUrl: "https://corecomms.net/packets",
    addedAt: "2026-07-19",
    verifiedAt: "2026-07-19",
  },
  {
    id: "meshcore-canada-forums",
    title: "MeshCore Canada Forums",
    subtitle: "MeshCore Canada Community Forums — forum.meshcore.ca",
    description:
      "Official MeshCore Canada community forums. Discuss MeshCore nodes, network setup, regional communities, and technical topics with operators across Canada including Alberta, Calgary, Edmonton and beyond.",
    url: "https://forum.meshcore.ca/",
    badge: "Community",
    badgeColor: "green",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "forum.meshcore.ca",
    note: "Open Forums",
    noteUrl: "https://forum.meshcore.ca/",
    addedAt: "2026-07-19",
    verifiedAt: "2026-07-19",
  },
  {
    id: "zapp-mobile",
    title: "YYC Mesh — Firehose (Zapp)",
    subtitle: "Observer Zapp Mobile — Calgary, Alberta",
    description:
      "Live firehose data stream from the YYC Mesh network via the Zapp Mobile observer node. Monitor real-time packet activity, node telemetry, and message traffic across the Calgary mesh.",
    url: "https://yycmesh.meshmonitoring.com/firehose",
    badge: "Firehose",
    badgeColor: "blue",
    icon: <FirehoseIcon className="w-6 h-6" />,
    tag: "yycmesh.meshmonitoring.com",
    note: "Open Firehose Feed",
    noteUrl: "https://yycmesh.meshmonitoring.com/firehose",
    qrCode: "https://d2xsxph8kpxj0f.cloudfront.net/310519663459784497/HNPJdRREoZxPBHo4cuB8dc/yyc-zapp-qr_65981a83.png",
    qrLink: "https://meshtastic.org/e/#CgMSAQESGxAHGPQDIAsoCDgBQANIAVAeaAF1AKxhRMAGAQ",
    qrCaption: "Scan to join the YYC Mesh Custom channel",
  },
  {
    id: "wyk0-bot",
    title: "YYC Mesh — Firehose (WYK0)",
    subtitle: "Observer WYK0 Bot — Calgary, Alberta",
    description:
      "Real-time firehose feed from the YYC Mesh network via the WYK0 bot observer. Track packet flow, signal quality, and node interactions across the YYC Meshtastic network.",
    url: "https://yyc.meshmonitoring.com/firehose",
    badge: "Firehose",
    badgeColor: "cyan",
    icon: <BotIcon className="w-6 h-6" />,
    tag: "yyc.meshmonitoring.com",
    note: "Open Firehose Feed",
    noteUrl: "https://yyc.meshmonitoring.com/firehose",
    qrCode: "https://d2xsxph8kpxj0f.cloudfront.net/310519663459784497/HNPJdRREoZxPBHo4cuB8dc/yyc-wyk0-qr_1f445bc9.png",
    qrLink: "https://meshtastic.org/e/#CgMSAQESGxAHGPQDIAsoCDgBQANIAVAeaAF1AKxhRMAGAQ",
    qrCaption: "Scan to join the YYC Mesh Custom channel",
  },
  {
    id: "malla-yyc-firehose",
    title: "Malla — YYCMesh",
    subtitle: "Observer Zapp Mobile — Calgary, Alberta",
    description:
      "Live data from the YYC Meshtastic Custom Network via the Zapp Mobile observer node and Malla. Real-time packet flow, signal quality, and node interactions across the YYC mesh.",
    url: "https://malla-yyc.meshmonitoring.com/",
    badge: "Firehose",
    badgeColor: "cyan",
    icon: <BotIcon className="w-6 h-6" />,
    tag: "malla-yyc.meshmonitoring.com",
    note: "Open Malla Firehose",
    noteUrl: "https://malla-yyc.meshmonitoring.com/",
    addedAt: "2026-04-22",
    verifiedAt: "2026-04-22",
  },
  {
    id: "canadaverse-firehose",
    title: "Canadaverse Mesh — Firehose",
    subtitle: "Live Packet Feed — Canadaverse National Network",
    description:
      "Live firehose feed from the Canadaverse national mesh network. Monitor real-time packet flow, node interactions, and network activity across the Canadaverse Meshtastic mesh.",
    url: "https://canadaverse.meshmonitoring.com/packets",
    badge: "Firehose",
    badgeColor: "green",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "canadaverse.meshmonitoring.com",
    note: "Open Canadaverse Firehose",
    noteUrl: "https://canadaverse.meshmonitoring.com/packets",
    addedAt: "2026-05-07",
    verifiedAt: "2026-05-07",
  },
  {
    id: "mshus-firehose",
    title: "Malla US — Meshtastic Network Firehose",
    subtitle: "Live Packet Feed — United States",
    description:
      "Live firehose feed from the US Meshtastic network on Malla dashboard. Monitor real-time packet flow, node interactions, and network activity across the USA Meshtastic mesh.",
    url: "https://mshus.meshmonitoring.com/packets",
    badge: "Firehose",
    badgeColor: "cyan",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "mshus.meshmonitoring.com",
    note: "Open US Meshtastic Firehose",
    noteUrl: "https://mshus.meshmonitoring.com/packets",
    addedAt: "2026-05-07",
    verifiedAt: "2026-05-07",
  },
  {
    id: "mshca-firehose",
    title: "Malla CA — Live Packet Feed",
    subtitle: "Live Packet Feed — Canada & World Wide",
    description:
      "Live firehose feed from the Canadian Meshtastic network on Malla dashboard. Monitor real-time packet flow, node interactions, and network activity across Canada and beyond.",
    url: "https://mshca.meshmonitoring.com/packets",
    badge: "Firehose",
    badgeColor: "cyan",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "mshca.meshmonitoring.com",
    note: "Open CA Packet Feed",
    noteUrl: "https://mshca.meshmonitoring.com/packets",
    addedAt: "2026-05-07",
    verifiedAt: "2026-05-07",
  },
  {
    id: "yyc-metrics-firehose",
    title: "Grafana Dashboard — YYC Mesh Network",
    subtitle: "Zapp Mobile Observer — Calgary, Alberta, Canada",
    description:
      "Grafana dashboard for the YYC Meshtastic Metrics Exporter (Zapp Mobile Observer). Visualise live and historical node metrics, packet rates, signal strength, and network health for the Calgary mesh. Log in with username \"guest\" and password \"guest\" to view the dashboard.",
    url: "https://yycmme.meshmonitoring.com/login",
    badge: "Firehose",
    badgeColor: "amber",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "yycmme.meshmonitoring.com",
    note: "Login: guest / guest",
    noteUrl: "https://yycmme.meshmonitoring.com/login",
    addedAt: "2026-05-09",
    verifiedAt: "2026-05-09",
  },
  {
    id: "camme-firehose",
    title: "Canadaverse Meshtastic Metrics Exporter",
    subtitle: "Grafana Dashboard — Canadaverse Network",
    description:
      "Grafana dashboard for the Canadaverse Meshtastic Metrics Exporter. Visualise live and historical node metrics, packet rates, signal strength, and network health across the Canadaverse MQTT network. Log in with username \"guest\" and password \"guest\" to view the dashboard.",
    url: "https://camme.meshmonitoring.com/login",
    badge: "Firehose",
    badgeColor: "sky",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "camme.meshmonitoring.com",
    note: "Login: guest / guest",
    noteUrl: "https://camme.meshmonitoring.com/login",
    addedAt: "2026-05-10",
    verifiedAt: "2026-05-10",
  },
  {
    id: "usmme-firehose",
    title: "msh/US Meshtastic Metrics Exporter",
    subtitle: "Grafana Dashboard — USA Network",
    description:
      "Grafana dashboard for the msh/US Meshtastic Metrics Exporter. Visualise live and historical node metrics, packet rates, signal strength, and network health across the US Meshtastic mesh network. Log in with username \"guest\" and password \"guest\" to view the dashboard.",
    url: "https://usmme.meshmonitoring.com/login",
    badge: "Firehose",
    badgeColor: "rose",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "usmme.meshmonitoring.com",
    note: "Login: guest / guest",
    noteUrl: "https://usmme.meshmonitoring.com/login",
    addedAt: "2026-05-10",
    verifiedAt: "2026-05-10",
  },
  {
    id: "yyc-mesh-chats",
    title: "YYC Mesh — Chats",
    subtitle: "Live Chat Stream — Calgary, Alberta",
    description:
      "Live chat stream from the YYC Mesh network. Browse real-time messages sent over the Calgary Meshtastic mesh, including channel traffic, direct messages, and community conversations as they happen.",
    url: "https://yycmesh.meshmonitoring.com/chat",
    badge: "Chat",
    badgeColor: "cyan",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "yycmesh.meshmonitoring.com",
    note: "Open Chat Stream",
    noteUrl: "https://yycmesh.meshmonitoring.com/chat",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "wyk0-chats",
    title: "YYC Mesh — Chats (WYK0)",
    subtitle: "Live Chat Stream — Calgary, Alberta",
    description:
      "Live chat stream from the YYC Mesh network via the WYK0 bot observer. Browse real-time messages, channel traffic, and community conversations as they flow through the Calgary Meshtastic mesh.",
    url: "https://yyc.meshmonitoring.com/chat",
    badge: "Chat",
    badgeColor: "blue",
    icon: <BotIcon className="w-6 h-6" />,
    tag: "yyc.meshmonitoring.com",
    note: "Open Chat Stream",
    noteUrl: "https://yyc.meshmonitoring.com/chat",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "canada-mesh",
    title: "Canada Mesh",
    subtitle: "Meshtastic Network",
    description:
      "National-scale firehose stream aggregating Meshtastic mesh traffic from across Canada. Observe cross-regional packet propagation, node density, and network health at a country-wide level.",
    url: "https://ca.meshmonitoring.com/firehose",
    badge: "Firehose",
    badgeColor: "green",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "ca.meshmonitoring.com",
    note: "Open Firehose Feed",
    noteUrl: "https://ca.meshmonitoring.com/firehose",
  },
  {
    id: "canada-mesh-chats",
    title: "Canada Mesh — Chats",
    subtitle: "Live Chat Stream — Canada",
    description:
      "Live chat stream aggregating messages from across the Canadian Meshtastic mesh network. Monitor real-time channel traffic, community conversations, and cross-regional message activity from coast to coast.",
    url: "https://ca.meshmonitoring.com/chat",
    badge: "Chat",
    badgeColor: "green",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "ca.meshmonitoring.com",
    note: "Open Chat Stream",
    noteUrl: "https://ca.meshmonitoring.com/chat",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "malla-yyc-chats",
    title: "YYC Mesh — Malla Chats",
    subtitle: "Malla Live Chat Stream — Calgary, Alberta",
    description:
      "Live chat stream from the YYC Mesh network on Malla dashboard. Browse real-time messages sent over the Calgary Meshtastic mesh, including channel traffic, direct messages, and community conversations as they happen on Malla.",
    url: "https://malla-yyc.meshmonitoring.com/chat",
    badge: "Chat",
    badgeColor: "cyan",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "malla-yyc.meshmonitoring.com",
    note: "Open Malla Chat Stream",
    noteUrl: "https://malla-yyc.meshmonitoring.com/chat",
    addedAt: "2026-04-22",
    verifiedAt: "2026-04-22",
  },
  {
    id: "malla-us-chats",
    title: "Malla US — Meshtastic Network Chats",
    subtitle: "Malla Live Chat Stream — United States",
    description:
      "Live chat stream from the US Meshtastic network on Malla dashboard. Browse real-time messages sent across the USA Meshtastic mesh, including channel traffic, direct messages, and community conversations as they happen.",
    url: "https://mshus.meshmonitoring.com/chat",
    badge: "Chat",
    badgeColor: "cyan",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "mshus.meshmonitoring.com",
    note: "Open Malla US Chat Stream",
    noteUrl: "https://mshus.meshmonitoring.com/chat",
    addedAt: "2026-05-07",
    verifiedAt: "2026-05-07",
  },
  {
    id: "mshca-chats",
    title: "Malla CA — Live Chat Stream",
    subtitle: "Malla Live Chat Stream — Canada & World Wide",
    description:
      "Live chat stream from the Canadian Meshtastic network on Malla dashboard. Browse real-time messages sent across the Canadian and worldwide Meshtastic mesh, including channel traffic, direct messages, and community conversations.",
    url: "https://mshca.meshmonitoring.com/chat",
    badge: "Chat",
    badgeColor: "cyan",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "mshca.meshmonitoring.com",
    note: "Open Malla CA Chat Stream",
    noteUrl: "https://mshca.meshmonitoring.com/chat",
    addedAt: "2026-05-07",
    verifiedAt: "2026-05-07",
  },
  {
    id: "canadaverse-malla-chats",
    title: "Canadaverse Mesh — Malla Network Chats",
    subtitle: "Malla Live Chat Stream — Canadaverse National Network",
    description:
      "Live chat stream from the Canadaverse national mesh network on Malla dashboard. Browse real-time messages from across the Canadaverse Meshtastic mesh, including channel traffic, direct messages, and community conversations.",
    url: "https://canadaverse.meshmonitoring.com/chat",
    badge: "Chat",
    badgeColor: "cyan",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "canadaverse.meshmonitoring.com",
    note: "Open Canadaverse Malla Chat Stream",
    noteUrl: "https://canadaverse.meshmonitoring.com/chat",
    addedAt: "2026-05-07",
    verifiedAt: "2026-05-07",
  },
  {
    id: "yyc-metrics-chat",
    title: "Grafana Dashboard — YYC Mesh Network",
    subtitle: "Zapp Mobile Observer — Calgary, Alberta, Canada",
    description:
      "Grafana dashboard for the YYC Meshtastic Metrics Exporter (Zapp Mobile Observer). Visualise live and historical node metrics, packet rates, signal strength, and network health for the Calgary mesh. Log in with username \"guest\" and password \"guest\" to view the dashboard.",
    url: "https://yycmme.meshmonitoring.com/login",
    badge: "Chat",
    badgeColor: "amber",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "yycmme.meshmonitoring.com",
    note: "Login: guest / guest",
    noteUrl: "https://yycmme.meshmonitoring.com/login",
    addedAt: "2026-05-09",
    verifiedAt: "2026-05-09",
  },
  {
    id: "meshmapper",
    title: "YYC MeshMapper",
    subtitle: "YYC MeshCore Map",
    description:
      "Interactive geographic map of the YYC MeshCore network. Visualize node locations, signal paths, and network topology across the Calgary region in real time.",
    url: "https://yyc.meshmapper.net/",
    badge: "Map",
    badgeColor: "violet",
    icon: <MapPinIcon className="w-6 h-6" />,
    tag: "yyc.meshmapper.net",
  },
  {
    id: "meshcore-analyzer",
    title: "MeshCore Analyzer",
    subtitle: "Network Analysis Tool",
    description:
      "Advanced mesh network analysis and visualization tool. Explore node relationships, routing paths, signal metrics, and network performance data for MeshCore deployments.",
    url: "https://analyzer.letsmesh.net/map",
    badge: "Analyzer",
    badgeColor: "amber",
    icon: <AnalyzerIcon className="w-6 h-6" />,
    tag: "analyzer.letsmesh.net",
  },
  {
    id: "meshmapper-yyc-core",
    title: "MeshMapper YYC",
    subtitle: "RF Coverage Map — Calgary, AB",
    description:
      "Live MeshMapper instance visualizing real-world MeshCore RF coverage across Calgary. See where the mesh reaches, which repeaters provide the best coverage, and where the dead zones are in the YYC area.",
    url: "https://yyc.meshmapper.net/",
    badge: "Map",
    badgeColor: "violet",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "yyc.meshmapper.net",
    note: "Powered by MeshMapper — wiki.meshmapper.net",
    noteUrl: "https://wiki.meshmapper.net/",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
  },
  {
    id: "canada-meshview",
    title: "Canada Mesh — MeshView",
    subtitle: "Meshtastic Network — Canada",
    description:
      "National-scale MeshView instance displaying Meshtastic nodes and mesh activity from across Canada. Explore node positions, signal paths, and network topology at a country-wide level.",
    url: "https://ca.meshmonitoring.com/meshview",
    badge: "MeshView",
    badgeColor: "sky",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "ca.meshmonitoring.com",
    note: "Open MeshView",
    noteUrl: "https://ca.meshmonitoring.com/meshview",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "yyc-meshview",
    title: "YYC Mesh — MeshView",
    subtitle: "Meshtastic Network — Calgary, Alberta",
    description:
      "YYC-specific MeshView instance displaying Meshtastic nodes and mesh activity across the Calgary region. Explore node positions, signal paths, and local network topology in real time.",
    url: "https://yycmesh.meshmonitoring.com/meshview",
    badge: "MeshView",
    badgeColor: "sky",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "yycmesh.meshmonitoring.com",
    note: "Open MeshView",
    noteUrl: "https://yycmesh.meshmonitoring.com/meshview",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "canada-meshinfo",
    title: "Canada Mesh — MeshInfo",
    subtitle: "Meshtastic Network — Canada",
    description:
      "National-scale MeshInfo dashboard aggregating node data, telemetry, and mesh statistics from across Canada. Browse node details, hardware types, firmware versions, and network health at a country-wide level.",
    url: "https://ca.meshmonitoring.com/meshinfo",
    badge: "MeshInfo",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "ca.meshmonitoring.com",
    note: "Open MeshInfo",
    noteUrl: "https://ca.meshmonitoring.com/meshinfo",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "yyc-meshinfo",
    title: "YYC Mesh — MeshInfo",
    subtitle: "Meshtastic Network — Calgary, Alberta",
    description:
      "YYC-specific MeshInfo dashboard aggregating node data, telemetry, and mesh statistics from the Calgary Meshtastic network. Browse node details, hardware types, firmware versions, and local network health.",
    url: "https://yycmesh.meshmonitoring.com/meshinfo",
    badge: "MeshInfo",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "yycmesh.meshmonitoring.com",
    note: "Open MeshInfo",
    noteUrl: "https://yycmesh.meshmonitoring.com/meshinfo",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "corescope-yyc-firehose",
    title: "YYC MeshCore Network — CoreScope Firehose",
    subtitle: "CoreScope Packets — Calgary, Alberta",
    description:
      "Live packet firehose from the YYC MeshCore Network via CoreScope. Real-time view of all packet activity, node telemetry, and mesh traffic flowing through the Calgary MeshCore network.",
    url: "https://corescopeyyc.meshmonitoring.com/#/packets",
    badge: "Firehose",
    badgeColor: "rose",
    icon: <FirehoseIcon className="w-6 h-6" />,
    tag: "corescopeyyc.meshmonitoring.com",
    note: "YYC CoreScope",
    noteUrl: "https://corescopeyyc.meshmonitoring.com/#/live",
    addedAt: "2026-07-01",
    verifiedAt: "2026-07-01",
  },
  {
    id: "corescope-yyc-chat",
    title: "YYC MeshCore Network — CoreScope Chats",
    subtitle: "CoreScope Chat Channels — Calgary, Alberta",
    description:
      "Live chat channel stream from the YYC MeshCore Network via CoreScope. Browse real-time messages, channel traffic, and community conversations flowing through the Calgary MeshCore mesh.",
    url: "https://corescopeyyc.meshmonitoring.com/#/channels/%23chat",
    badge: "Chat",
    badgeColor: "rose",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "corescopeyyc.meshmonitoring.com",
    note: "YYC CoreScope",
    noteUrl: "https://corescopeyyc.meshmonitoring.com/#/live",
    addedAt: "2026-07-01",
    verifiedAt: "2026-07-01",
  },
  {
    id: "cedarmesh-hub",
    title: "CedarMesh.ca — GTA+ Mesh Hub",
    subtitle: "Greater Toronto Area, CA",
    description:
      "Community hub for the Greater Toronto Area Meshtastic and MeshCore mesh network. Features setup guides, local mesh tools, a battery & solar calculator, RF power estimator, and a welcoming space for GTA+ mesh operators.",
    url: "https://cedarmesh.ca",
    badge: "Community",
    badgeColor: "blue",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "cedarmesh.ca",
    note: "GTA+ Mesh Community",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
];

const resourceServices: ServiceCard[] = [
  {
    id: "mt-mc-relay",
    title: "Meshtastic\u2194MeshCore Relay",
    subtitle: "Protocol Bridge",
    description:
      "A relay bridge enabling seamless message passing between Meshtastic and MeshCore networks, allowing operators on both protocols to communicate across the mesh.",
    url: "https://meshnard.com/mesh/mt-mc_relay",
    badge: "Tool",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "meshnard.com",
  },
  {
    id: "canadian-mesh-links",
    title: "Canadian Mesh Links",
    subtitle: "by MeshNard",
    description:
      "Curated directory of Canadian mesh network resources, tools, communities, and reference links compiled by MeshNard for Meshtastic and MeshCore operators across Canada.",
    url: "https://meshnard.com/meshlinks",
    badge: "Directory",
    badgeColor: "cyan",
    icon: <LinkIcon className="w-6 h-6" />,
    tag: "meshnard.com",
  },
  {
    id: "mesh-web-relay",
    title: "Mesh Web Relay",
    subtitle: "Northern BC",
    description:
      "A secure message relay bridging the internet, local Meshtastic and MeshCore networks in Northern BC, and the Canadaverse MQTT network \u2014 enabling cross-network communication.",
    url: "https://relay.meshnard.com/",
    badge: "Relay",
    badgeColor: "teal",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "relay.meshnard.com",
  },
  {
    id: "meshnard-software",
    title: "MeshNard Mesh Software",
    subtitle: "Open Source Tools",
    description:
      "A collection of open source mesh networking software tools developed by MeshNard for Meshtastic and MeshCore operators, including utilities, scripts, and integrations.",
    url: "https://meshnard.com/mesh/software",
    badge: "Software",
    badgeColor: "amber",
    icon: <AnalyzerIcon className="w-6 h-6" />,
    tag: "meshnard.com",
  },
  {
    id: "meshing-around",
    title: "Meshing Around",
    subtitle: "Mesh Bot",
    description:
      "An open source bot for Meshtastic network testing and BBS activities. Supports automated network health checks, message relay, and bulletin board system features for mesh operators.",
    url: "https://github.com/SpudGunMan/meshing-around",
    badge: "Bot",
    badgeColor: "rose",
    icon: <BotIcon className="w-6 h-6" />,
    tag: "github.com/SpudGunMan",
  },
  {
    id: "meshcore-bot",
    title: "MeshCore Bot",
    subtitle: "Python Automation Bot",
    description:
      "A Python bot connecting to MeshCore networks via serial, BLE, or TCP/IP. Responds to keywords, executes plugin-based commands, and provides weather, solar conditions, and satellite pass data. Includes Discord bridge, MQTT packet capture, map uploader, rate limiting, user management, and scheduled messages.",
    url: "https://github.com/agessaman/meshcore-bot",
    badge: "Bot",
    badgeColor: "sky",
    icon: <BotIcon className="w-6 h-6" />,
    tag: "github.com/agessaman",
  },
  {
    id: "meshmonitor-org",
    title: "MeshMonitor",
    subtitle: "Your mesh. Your data.",
    description:
      "Self-hosted Meshtastic monitoring with real-time maps, alerts, and full network awareness.",
    url: "https://meshmonitor.org/",
    badge: "MeshMonitor",
    badgeColor: "rose",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "meshmonitor.org",
  },
  {
    id: "meshsense-app",
    title: "MeshSense",
    subtitle: "Desktop Network Monitor",
    description:
      "A simple, open-source application that monitors, maps and graphically displays all the vital stats of your area's Meshtastic network — including connected nodes, signal reports, trace routes and more.",
    url: "https://affirmatech.com/meshsense",
    badge: "Software",
    badgeColor: "amber",
    icon: <AnalyzerIcon className="w-6 h-6" />,
    tag: "affirmatech.com",
  },
  {
    id: "meshtastic-metrics-exporter",
    title: "Meshtastic Metrics Exporter",
    subtitle: "MQTT → TimescaleDB + Grafana",
    description:
      "Collects and stores comprehensive data from Meshtastic MQTT servers into TimescaleDB, with pre-configured Grafana dashboards for visualization and analysis of node telemetry and network activity.",
    url: "https://github.com/tcivie/meshtastic-metrics-exporter",
    badge: "Tool",
    badgeColor: "violet",
    icon: <AnalyzerIcon className="w-6 h-6" />,
    tag: "github.com/tcivie",
  },
  {
    id: "tc2-bbs-mesh",
    title: "TC2-BBS-mesh",
    subtitle: "Meshtastic BBS System",
    description:
      "The TC\u00b2-BBS system integrated with Meshtastic devices. Supports message handling, bulletin boards, mail systems, and a channel directory for mesh network operators.",
    url: "https://github.com/TheCommsChannel/TC2-BBS-mesh",
    badge: "Bot",
    badgeColor: "rose",
    icon: <BotIcon className="w-6 h-6" />,
    tag: "github.com/TheCommsChannel",
  },
  {
    id: "meshcore-observer-onboard",
    title: "MeshCore Analyzer — Add an Observer",
    subtitle: "Network Analysis Tool",
    description:
      "Observers are MQTT-connected MeshCore nodes that report the packets they hear to the MeshCore Analyzer service. By collecting data from multiple Observers across different locations, the service analyzes network reliability, packet routing, and coverage from many perspectives. Observers can be MeshCore repeaters, room servers, or companion devices.",
    url: "https://analyzer.letsmesh.net/observer/onboard",
    badge: "Tool",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "analyzer.letsmesh.net",
  },
  {
    id: "meshinfo-lite",
    title: "MeshInfo Lite",
    subtitle: "MQTT Visualizer — Python + MariaDB",
    description:
      "A highly customized Python application that connects to an MQTT server receiving Meshtastic messages for visualizing and inspecting traffic. Uses MariaDB to persist content. Docker Compose support included for easy self-hosted deployment.",
    url: "https://github.com/dadecoza/meshinfo-lite",
    badge: "MeshInfo",
    badgeColor: "emerald",
    icon: <AnalyzerIcon className="w-6 h-6" />,
    tag: "github.com/dadecoza",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
  },
  {
    id: "meshinfo",
    title: "MeshInfo",
    subtitle: "Real-time Mesh Web App",
    description:
      "A real-time web application for visualizing and monitoring Meshtastic mesh networks. Connects to one or more MQTT brokers, decodes protobuf and JSON messages in real time, stores everything in PostgreSQL, and serves it through a FastAPI backend and React frontend.",
    url: "https://github.com/MeshAddicts/meshinfo",
    badge: "MeshInfo",
    badgeColor: "emerald",
    icon: <AnalyzerIcon className="w-6 h-6" />,
    tag: "github.com/MeshAddicts",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
  },
  {
    id: "meshmapper-wardriving",
    title: "MeshMapper for MeshCore Wardriving",
    subtitle: "RF Coverage Visualizer — MeshCore",
    description:
      "Visualizes real-world MeshCore coverage using data collected by local mesh operators wardriving their area. Unlike simple node maps, MeshMapper shows actual RF coverage — answering 'Can I reach the mesh from here?', 'Which repeater gives the best coverage?', and 'Where are the dead zones?' Built with contributions from the Greater Ottawa Mesh Radio Enthusiasts.",
    url: "https://wiki.meshmapper.net/",
    badge: "Wardriving",
    badgeColor: "violet",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "wiki.meshmapper.net",
    note: "Community: Greater Ottawa Mesh Radio Enthusiasts",
    noteUrl: "https://ottawamesh.ca/",
    note2: "Live Coverage Map — YOW Ottawa",
    note2Url: "https://yow.meshmapper.net/",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
  },
  {
    id: "meshmapper-yyc",
    title: "MeshMapper YYC",
    subtitle: "Calgary, Alberta — Canada",
    description:
      "Live MeshMapper instance visualizing real-world MeshCore RF coverage across Calgary (YYC). See where the mesh reaches, which repeaters provide the best coverage, and where the dead zones are.",
    url: "https://yyc.meshmapper.net/",
    badge: "Wardriving",
    badgeColor: "violet",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "yyc.meshmapper.net",
    note: "Network: YYC MeshCore",
    noteUrl: "https://yycmesh.com/",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
  },
  {
    id: "meshmapper-yow",
    title: "MeshMapper YOW",
    subtitle: "Ottawa, Ontario — Canada",
    description:
      "Live MeshMapper instance visualizing real-world MeshCore RF coverage across Ottawa (YOW). Built and maintained by the Greater Ottawa Mesh Radio Enthusiasts.",
    url: "https://yow.meshmapper.net/",
    badge: "Wardriving",
    badgeColor: "violet",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "yow.meshmapper.net",
    note: "Community: Greater Ottawa Mesh Radio Enthusiasts",
    noteUrl: "https://ottawamesh.ca/",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
  },
  {
    id: "mesh-web-relay-2",
    title: "Mesh Web Relay",
    subtitle: "Web-based Meshtastic Relay",
    description:
      "A web-based relay for Meshtastic networks by meshnard. Connect to your local mesh from any browser — no app install required. Bridges Meshtastic MQTT traffic to a clean web interface for sending and receiving messages across the mesh.",
    url: "https://relay.meshnard.com/",
    badge: "Relay",
    badgeColor: "teal",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "relay.meshnard.com",
    note: "By meshnard",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
  },
    {
    id: "interlink-radio",
    title: "Interlink Radio",
    subtitle: "Mesh Resources & Chat Groups",
    description:
      "A community resource hub sharing Telegram mesh chat groups, Discord mesh groups, and much more for Meshtastic and MeshCore enthusiasts. Created to help the community discover and connect with mesh chat groups worldwide.",
    url: "https://interlinkradio.weebly.com/",
    badge: "Directory",
    badgeColor: "teal",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "interlinkradio.weebly.com",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
  },
  {
    id: "eastmesh-dashboard",
    title: "EastMeSH",
    subtitle: "CoreScope — Eastern US MeshCore Initiative",
    description:
      "Eastern US MeshCore is an initiative to bring all east coast MeshCore communities together in order to visualize the traffic between states from a single site. Aggregates live mesh traffic across the eastern seaboard into one unified view.",
    url: "https://eastme.sh/",
    badge: "Dashboard",
    badgeColor: "blue",
    icon: <DashboardIcon className="w-6 h-6" />,
    tag: "eastme.sh",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
  {
    id: "corecomms-dashboard",
    title: "CoreComms",
    subtitle: "CoreScope — Global MeshCore Telemetry Platform",
    description:
      "CoreComms is a comprehensive, real-time mesh network monitoring and telemetry platform designed to visualize, track, and diagnose mesh network traffic on a global scale. Provides live dashboards for MeshCore network health, node activity, and inter-community traffic.",
    url: "https://corecomms.net/",
    badge: "Dashboard",
    badgeColor: "blue",
    icon: <DashboardIcon className="w-6 h-6" />,
    tag: "corecomms.net",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
  {
    id: "meshcore-ninja-firmwares",
    title: "MeshCore Ninja — Firmwares",
    subtitle: "MeshCore Firmware Directory",
    description:
      "A comprehensive directory of MeshCore firmware builds and variants. Find the right firmware for your hardware, compare versions, and stay up to date with the latest MeshCore firmware releases across supported devices.",
    url: "https://meshcore.ninja/firmwares/",
    badge: "Directory",
    badgeColor: "teal",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "meshcore.ninja",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
  {
    id: "meshcore-ninja-software",
    title: "MeshCore Ninja — Software",
    subtitle: "MeshCore Software Directory",
    description:
      "A curated directory of MeshCore software tools, clients, and utilities. Discover apps, dashboards, and integrations built for the MeshCore ecosystem, all in one place.",
    url: "https://meshcore.ninja/software/",
    badge: "Directory",
    badgeColor: "teal",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "meshcore.ninja",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
];
const communityServices: ServiceCard[] = [
  {
    id: "yyc-custom-mesh",
    title: "YYC Custom Mesh",
    subtitle: "YYCMesh Community",
    description:
      "Local HAMs and hobbyists running a public, off-grid communications mesh in Southern Alberta using Meshtastic. Come test the new YYC Mesh radio settings and participate in a fresh Meshtastic network!",
    url: "https://yycmesh.com/",
    badge: "Community",
    badgeColor: "sky",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "yycmesh.com",
    note: "YYC Mesh Radio Settings",
    noteUrl: "https://yycmesh.com/about",
    qrCode: "https://d2xsxph8kpxj0f.cloudfront.net/310519663459784497/HNPJdRREoZxPBHo4cuB8dc/yycmesh-join_6c2de6ec.png",
    qrLink: "https://meshtastic.org/e/#CgMSAQESGxAHGPQDIAsoCDgBQANIAVAeaAF1AKxhRMAGAQ",
  },
  {
    id: "canadaverse-dashboard",
    title: "Canadaverse",
    subtitle: "Dashboard",
    description:
      "Community mesh dashboard for the Canadaverse MQTT network. Explore node activity, message traffic, and network statistics. Guest access available with credentials guest / guest.",
    url: "https://dash.mt.gt",
    badge: "Dashboard",
    badgeColor: "sky",
    icon: <DashboardIcon className="w-6 h-6" />,
    tag: "dash.mt.gt",
    note: "Login: guest / guest — Maintainer: @tb0hdan",
    note2: "Canadaverse Meshtastic Metrics Exporter",
    note2Url: "https://dash.mt.gt/d/edqkge9mf7v28g/main-dashboard?orgId=1&refresh=5s&from=now-24h&to=now",
  },
  {
    id: "yyc-metrics-dashboard",
    title: "Grafana Dashboard — YYC Mesh Network",
    subtitle: "Zapp Mobile Observer — Calgary, Alberta, Canada",
    description:
      "Grafana dashboard for the YYC Meshtastic Metrics Exporter (Zapp Mobile Observer). Visualise live and historical node metrics, packet rates, signal strength, and network health for the Calgary mesh. Guest access available with credentials guest / guest.",
    url: "https://yycmme.meshmonitoring.com/login",
    badge: "Dashboard",
    badgeColor: "amber",
    icon: <DashboardIcon className="w-6 h-6" />,
    tag: "yycmme.meshmonitoring.com",
    note: "Login: guest / guest",
    noteUrl: "https://yycmme.meshmonitoring.com/login",
    addedAt: "2026-05-09",
    verifiedAt: "2026-05-09",
  },
  {
    id: "camme-dashboard",
    title: "Canadaverse Meshtastic Metrics Exporter",
    subtitle: "Grafana Dashboard — Canadaverse Network",
    description:
      "Grafana dashboard for the Canadaverse Meshtastic Metrics Exporter. Visualise live and historical node metrics, packet rates, signal strength, and network health across the Canadaverse MQTT network. Guest access available with credentials guest / guest.",
    url: "https://camme.meshmonitoring.com/login",
    badge: "Dashboard",
    badgeColor: "sky",
    icon: <DashboardIcon className="w-6 h-6" />,
    tag: "camme.meshmonitoring.com",
    note: "Login: guest / guest",
    noteUrl: "https://camme.meshmonitoring.com/login",
    addedAt: "2026-05-10",
    verifiedAt: "2026-05-10",
  },
  {
    id: "meshcore-ca-hub",
    title: "MeshCore Canada",
    subtitle: "Community Hub — meshcore.ca",
    description:
      "The central community hub for MeshCore operators across Canada. Find news, resources, documentation, and community links for the Canadian MeshCore mesh network. A great starting point for anyone getting into MeshCore in Canada.",
    url: "https://meshcore.ca/",
    badge: "Community",
    badgeColor: "orange",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "meshcore.ca",
    note: "Canadian MeshCore community hub",
    noteUrl: "https://meshcore.ca/",
    addedAt: "2026-05-16",
    verifiedAt: "2026-05-16",
  },
  {
    id: "corescope-home",
    title: "CoreScope — MeshCore Canada",
    subtitle: "Live MeshCore Network Dashboard",
    description:
      "CoreScope is a live MeshCore network dashboard for Canada. Explore connected nodes, active channels, live packet traffic, and observer coverage across the Canadian MeshCore network in real time.",
    url: "https://live.meshcore.ca/#/home",
    badge: "Dashboard",
    badgeColor: "orange",
    icon: <DashboardIcon className="w-6 h-6" />,
    tag: "live.meshcore.ca",
    note: "Powered by live.meshcore.ca",
    noteUrl: "https://live.meshcore.ca/#/home",
    addedAt: "2026-05-16",
    verifiedAt: "2026-05-16",
  },
  {
    id: "corescope-live",
    title: "CoreScope — Mesh LIVE",
    subtitle: "Real-Time Packet Stream — MeshCore Canada",
    description:
      "Watch live MeshCore packet traffic across Canada in real time. CoreScope LIVE streams incoming packets from observer nodes, giving you an instant view of network activity, message routing, and signal events as they happen.",
    url: "https://live.meshcore.ca/#/live",
    badge: "Firehose",
    badgeColor: "rose",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "live.meshcore.ca",
    note: "Powered by live.meshcore.ca",
    noteUrl: "https://live.meshcore.ca/#/live",
    addedAt: "2026-05-16",
    verifiedAt: "2026-05-16",
  },
  {
    id: "corescope-map",
    title: "CoreScope — Map",
    subtitle: "Node Map — MeshCore Canada",
    description:
      "Interactive node map for the Canadian MeshCore network. See where active nodes and observers are located across Canada, visualise coverage areas, and explore network topology at a glance.",
    url: "https://live.meshcore.ca/#/map",
    badge: "Map",
    badgeColor: "emerald",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "live.meshcore.ca",
    note: "Powered by live.meshcore.ca",
    noteUrl: "https://live.meshcore.ca/#/map",
    addedAt: "2026-05-16",
    verifiedAt: "2026-05-16",
  },
  {
    id: "corescope-channels",
    title: "CoreScope — Channels",
    subtitle: "Channel Directory — MeshCore Canada",
    description:
      "Browse and explore active MeshCore channels across Canada. CoreScope Channels lists all known channels heard by observer nodes, including channel names, activity levels, and the nodes using them.",
    url: "https://live.meshcore.ca/#/channels",
    badge: "Info",
    badgeColor: "teal",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "live.meshcore.ca",
    note: "Powered by live.meshcore.ca",
    noteUrl: "https://live.meshcore.ca/#/channels",
    addedAt: "2026-05-16",
    verifiedAt: "2026-05-16",
  },
  {
    id: "corescope-observers",
    title: "CoreScope — Observers",
    subtitle: "Observer Network — MeshCore Canada",
    description:
      "View all active CoreScope observer nodes contributing data to the Canadian MeshCore network. Each observer is an MQTT-connected MeshCore node reporting packets it hears, enabling network-wide analysis and coverage mapping.",
    url: "https://live.meshcore.ca/#/observers",
    badge: "Monitor",
    badgeColor: "violet",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "live.meshcore.ca",
    note: "Powered by live.meshcore.ca",
    noteUrl: "https://live.meshcore.ca/#/observers",
    addedAt: "2026-05-16",
    verifiedAt: "2026-05-16",
  },
  {
    id: "canadaverse-meshinfo",
    title: "Canadaverse MeshInfo",
    subtitle: "Node Information Portal",
    description:
      "Detailed node information portal for the Canadaverse mesh network. Look up node profiles, hardware details, telemetry history, and connectivity data for nodes seen on the Canadaverse MQTT server.",
    url: "https://mi.mt.gt/",
    badge: "Info",
    badgeColor: "teal",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "mi.mt.gt",
  },
  {
    id: "ottawa-mesh",
    title: "Greater Ottawa Mesh Enthusiasts",
    subtitle: "Ottawa Mesh Community",
    description:
      "Hub for the Greater Ottawa area Meshtastic mesh community. Find local node information, community resources, and connect with Ottawa-area mesh operators.",
    url: "https://ottawamesh.ca/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "ottawamesh.ca",
  },
  {
    id: "node-map",
    title: "Meshtastic Node Map",
    subtitle: "map.mt.gt",
    description:
      "A nearly live map of Meshtastic nodes seen by the Canadaverse MQTT server. Discover active nodes across Canada, their positions, and signal reach on an interactive map.",
    url: "https://map.mt.gt/",
    badge: "Map",
    badgeColor: "violet",
    icon: <MapPinIcon className="w-6 h-6" />,
    tag: "map.mt.gt",
  },
  {
    id: "canadaverse-wiki",
    title: "Canadaverse Mesh Wiki",
    subtitle: "Community Knowledge Base",
    description:
      "Comprehensive wiki covering Canadaverse mesh setup, configuration guides, node best practices, and community documentation for Canadian Meshtastic operators.",
    url: "https://wiki.mt.gt/",
    badge: "Wiki",
    badgeColor: "teal",
    icon: <BookIcon className="w-6 h-6" />,
    tag: "wiki.mt.gt",
  },
  {
    id: "meshmon-kw",
    title: "MeshMonitor",
    subtitle: "KW / NEOSG2 Region",
    description:
      "Regional mesh health monitoring and node status dashboard for the Kitchener-Waterloo and NEOSG2 areas. Track node uptime, signal quality, and network health in real time.",
    url: "https://meshmon.canadaverse.org/#nodes",
    badge: "Monitor",
    badgeColor: "rose",
    icon: <HeartbeatIcon className="w-6 h-6" />,
    tag: "meshmon.canadaverse.org",
  },
  {
    id: "cedarmesh",
    title: "CedarMesh",
    subtitle: "GTA+ Community Hub",
    description:
      "Greater Toronto Area and surrounding region community hub featuring tools, setup guides, local mesh resources, and a welcoming space for GTA+ Meshtastic enthusiasts.",
    url: "https://cedarmesh.ca/",
    badge: "Community",
    badgeColor: "amber",
    icon: <TreeIcon className="w-6 h-6" />,
    tag: "cedarmesh.ca",
  },
  {
    id: "canadaverse-links",
    title: "Canadaverse Links Directory",
    subtitle: "Resource Index",
    description:
      "Curated directory of Canadaverse mesh network resources, tools, community links, and external references. The central index for everything in the Canadian mesh ecosystem.",
    url: "https://canadaverse.org/",
    badge: "Directory",
    badgeColor: "cyan",
    icon: <LinkIcon className="w-6 h-6" />,
    tag: "canadaverse.org",
  },
  {
    id: "discord-yyc-meshcore",
    title: "YYC MeshCore Network",
    subtitle: "Discord Community",
    description:
      "Join the YYC MeshCore Network Discord server — connect with local mesh operators, share node updates, get help with setup, and stay up to date with YYC mesh activity.",
    url: "https://discord.gg/CznDhsRWnJ",
    badge: "Discord",
    badgeColor: "violet",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.032.054a19.9 19.9 0 0 0 5.993 3.03.077.077 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
    tag: "discord.gg/CznDhsRWnJ",
    note: "Join the YYC MeshCore Network — open to all mesh enthusiasts",
  },
  {
    id: "telegram-meshmonitoring-channel",
    title: "Mesh Monitoring",
    subtitle: "Telegram Channel",
    description:
      "Official Mesh Monitoring Telegram channel — stay up to date with announcements, new listings, and updates for the Canadian & USA mesh network directory.",
    url: "https://t.me/meshmonitoring",
    badge: "Telegram",
    badgeColor: "sky",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    ),
    tag: "t.me/meshmonitoring",
    note: "Announcements & updates channel",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
  },
  {
    id: "telegram-meshmonitoring-group",
    title: "Mesh Monitoring",
    subtitle: "Telegram Group",
    description:
      "Official Mesh Monitoring Telegram group — join the conversation with mesh operators across Canada and the USA. Share tips, ask questions, and connect with the community.",
    url: "https://t.me/meshmonitoringgroup",
    badge: "Telegram",
    badgeColor: "sky",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    ),
    tag: "t.me/meshmonitoringgroup",
    note: "Community discussion group",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
  },
  {
    id: "telegram-mesh-networks",
    title: "Mesh Networks on Telegram",
    subtitle: "Telegram Group — Global",
    description:
      "A Telegram group for mesh networking enthusiasts worldwide. Connect with Meshtastic and MeshCore operators, share network updates, discuss hardware, and stay up to date with the global mesh community.",
    url: "https://t.me/+3XvTwby0GW1jYTU5",
    badge: "Telegram",
    badgeColor: "sky",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    ),
    tag: "t.me/+3XvTwby0GW1jYTU5",
    note: "Global mesh networking community",
    addedAt: "2026-05-07",
    verifiedAt: "2026-05-07",
  },
  {
    id: "salish-mesh",
    title: "Salish Mesh",
    subtitle: "🇨🇦 Salish Sea & Surrounding Area — Canada",
    description:
      "Community mesh network covering the Salish Sea and surrounding region, connecting Meshtastic operators across coastal British Columbia and the Pacific Northwest border area.",
    url: "https://salishmesh.net/",
    badge: "Community",
    badgeColor: "green",
    tag: "salishmesh.net",
  },
  {
    id: "vancouver-mesh",
    title: "Vancouver MESH",
    subtitle: "🇨🇦 Vancouver, BC & South Island — Canada",
    description:
      "Community group building a mesh network of solar-powered Meshtastic radios in Vancouver, BC and the South Island area. Focused on resilient, off-grid community communications.",
    url: "https://vancouvermesh.ca/",
    badge: "Community",
    badgeColor: "green",
    tag: "vancouvermesh.ca",
  },
  {
    id: "yeg-mesh",
    title: "YEG MESH",
    subtitle: "🇨🇦 Edmonton, Alberta — Canada",
    description:
      "Edmonton's core mesh community, following the Calgary community's lead and adopting the new \"Custom LongModTurbo\" settings for a fresh, high-performance Meshtastic network.",
    url: "https://yegmesh.ca/",
    badge: "Community",
    badgeColor: "green",
    tag: "yegmesh.ca",
  },
  {
    id: "meshmapper-yow-community",
    title: "MeshMapper YOW",
    subtitle: "🇨🇦 Ottawa, Ontario — Canada",
    description:
      "Live MeshMapper instance visualizing real-world MeshCore RF coverage across Ottawa (YOW). Built and maintained by the Greater Ottawa Mesh Radio Enthusiasts.",
    url: "https://yow.meshmapper.net/",
    badge: "Community",
    badgeColor: "violet",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "yow.meshmapper.net",
    note: "Community: Greater Ottawa Mesh Radio Enthusiasts",
    noteUrl: "https://ottawamesh.ca/",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
  },
  {
    id: "interlink-radio-community",
    title: "Interlink Radio",
    subtitle: "Mesh Chat Groups & Resources",
    description:
      "A community hub sharing Telegram mesh chat groups, Discord mesh groups, and resources for Meshtastic and MeshCore enthusiasts worldwide. A great starting point for finding your local mesh community online.",
    url: "https://interlinkradio.weebly.com/",
    badge: "Directory",
    badgeColor: "teal",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "interlinkradio.weebly.com",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
  },
  {
    id: "cedarmesh-discord",
    title: "Discord Channel — GTA+ LoRa Meshes",
    subtitle: "Greater Toronto Area, CA",
    description:
      "Official Discord server for the GTA+ LoRa Mesh community. Join to connect with local operators, share field notes, and coordinate network improvements.",
    url: "https://discord.com/invite/e8tDZAGPv5",
    badge: "Community",
    badgeColor: "blue",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "cedarmesh.ca",
    note: "CedarMesh.ca",
    noteUrl: "https://cedarmesh.ca",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "gta-meshcore-map",
    title: "GTA+ MeshCore Map",
    subtitle: "Greater Toronto Area, CA",
    description:
      "Interactive MeshCore network map for the Greater Toronto Area and surrounding regions, powered by the LetsMesh analyzer.",
    url: "https://analyzer.letsmesh.net/map?lat=43.76723&long=-79.42263&zoom=11",
    badge: "Map",
    badgeColor: "sky",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "analyzer.letsmesh.net",
    note: "CedarMesh.ca",
    noteUrl: "https://cedarmesh.ca",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "cedarmesh-battery-calc",
    title: "Battery & Solar Runtime Calculator",
    subtitle: "Greater Toronto Area, CA",
    description:
      "Estimate device runtime with battery packs and optional solar assist. A handy tool for planning off-grid Meshtastic deployments.",
    url: "https://cedarmesh.ca/battery_solar_runtime_calculator.html",
    badge: "Tool",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "cedarmesh.ca",
    note: "CedarMesh.ca",
    noteUrl: "https://cedarmesh.ca",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "cedarmesh-rf-calc",
    title: "RF Power & EIRP Estimator",
    subtitle: "Greater Toronto Area, CA",
    description:
      "Calculate effective radiated power based on TX power, antenna gain, and cable/connector losses. Essential for planning compliant and optimized Meshtastic setups.",
    url: "https://cedarmesh.ca/rf_power_eirp_estimator.html",
    badge: "Tool",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "cedarmesh.ca",
    note: "CedarMesh.ca",
    noteUrl: "https://cedarmesh.ca",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "cedarmesh-blog",
    title: "CedarMesh Blog",
    subtitle: "Greater Toronto Area, CA",
    description:
      "Updates, guides, and field notes from the GTA+ community. A growing resource for Meshtastic and MeshCore operators in the Greater Toronto Area.",
    url: "https://cedarmesh.ca/blog.html",
    badge: "Community",
    badgeColor: "blue",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "cedarmesh.ca",
    note: "CedarMesh.ca",
    noteUrl: "https://cedarmesh.ca",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "waterloo-meshview",
    title: "Waterloo Meshview",
    subtitle: "Waterloo, CA",
    description:
      "Waterloo region dashboard for mesh stats and node health, powered by the Canadaverse network.",
    url: "https://canadaverse.org/map",
    badge: "Dashboard",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "canadaverse.org",
    note: "Canadaverse",
    noteUrl: "https://canadaverse.org",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "waterloo-meshsense",
    title: "Waterloo MeshSense",
    subtitle: "Waterloo, CA",
    description:
      "Waterloo sensor data and environmental dashboards, providing real-time mesh health and coverage insights for the Waterloo region.",
    url: "https://meshsense.canadaverse.org/",
    badge: "Dashboard",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "meshsense.canadaverse.org",
    note: "Canadaverse",
    noteUrl: "https://canadaverse.org",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "canadaverse-adsb",
    title: "Canadaverse ADS-B",
    subtitle: "Canada",
    description:
      "Live aircraft tracking and local ADS-B coverage, hosted by the Canadaverse community. A unique complement to the mesh network monitoring suite.",
    url: "https://adsb.canadaverse.org/",
    badge: "Dashboard",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "adsb.canadaverse.org",
    note: "Canadaverse",
    noteUrl: "https://canadaverse.org",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  // ── MeshCore Analyzers — CoreScope ──────────────────────────────────────────
  {
    id: "corescope-sfbay",
    title: "SF Bay Area — MeshCore Analyzer",
    subtitle: "CoreScope — San Francisco Bay Area",
    description:
      "Live MeshCore CoreScope analyzer for the SF Bay Area mesh network. Monitor real-time node activity, channel traffic, and network topology across the San Francisco Bay Area MeshCore community.",
    url: "https://analyzer.00id.net/#/live",
    badge: "MeshView",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "analyzer.00id.net",
    note: "SF Bay Area MeshCore",
    noteUrl: "https://analyzer.00id.net/#/live",
    addedAt: "2026-06-09",
    verifiedAt: "2026-06-09",
  },
  {
    id: "corescope-tennmesh",
    title: "TennMesh — Tennessee CoreScope",
    subtitle: "CoreScope — Tennessee",
    description:
      "Live MeshCore CoreScope analyzer for the TennMesh network covering Tennessee. Track node positions, channel activity, and mesh connectivity across the TennMesh community.",
    url: "https://live.tennmesh.com/#/live",
    badge: "MeshView",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "live.tennmesh.com",
    note: "TennMesh — Tennessee",
    noteUrl: "https://live.tennmesh.com/#/live",
    addedAt: "2026-06-09",
    verifiedAt: "2026-06-09",
  },
  {
    id: "corescope-boston",
    title: "Boston MeshCore — CoreScope",
    subtitle: "CoreScope — Boston, Massachusetts",
    description:
      "Live MeshCore CoreScope analyzer for the Boston mesh network. Monitor node activity, channel traffic, and network health for the Boston MeshCore community.",
    url: "https://mcanalyzer.yellowcooln.cloud/",
    badge: "MeshView",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "mcanalyzer.yellowcooln.cloud",
    note: "Boston MeshCore",
    noteUrl: "https://mcanalyzer.yellowcooln.cloud/",
    addedAt: "2026-06-09",
    verifiedAt: "2026-06-09",
  },
  {
    id: "corescope-cascadia",
    title: "CascadiaMesh Analyzer",
    subtitle: "CoreScope — Pacific Northwest",
    description:
      "Live MeshCore CoreScope analyzer for CascadiaMesh covering the Pacific Northwest. Track node positions, channel activity, and mesh connectivity across the PNW CascadiaMesh community.",
    url: "https://analyzer.cascadiamesh.org/#/live",
    badge: "MeshView",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "analyzer.cascadiamesh.org",
    note: "CascadiaMesh — PNW",
    noteUrl: "https://analyzer.cascadiamesh.org/#/live",
    addedAt: "2026-06-09",
    verifiedAt: "2026-06-09",
  },
  {
    id: "corescope-swbc",
    title: "SWBC / Salish Mesh — CoreScope",
    subtitle: "CoreScope — 🇨🇦 British Columbia, Canada",
    description:
      "Live MeshCore CoreScope analyzer for the SWBC and Salish Mesh community covering coastal British Columbia. Monitor node activity, channel traffic, and network health across the Salish Sea region.",
    url: "https://analyzer.ve7kod.ca/map#/live",
    badge: "MeshView",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "analyzer.ve7kod.ca",
    note: "SWBC / Salish Mesh — BC",
    noteUrl: "https://analyzer.ve7kod.ca/map#/live",
    addedAt: "2026-06-09",
    verifiedAt: "2026-06-09",
  },
  {
    id: "corescope-wcmesh",
    title: "West Coast Mesh — CoreScope",
    subtitle: "CoreScope — WCMesh, West Coast USA",
    description:
      "Live MeshCore CoreScope analyzer for West Coast Mesh (WCMesh). Monitor real-time node activity, channel traffic, and network topology across the WCMesh community on the US West Coast.",
    url: "https://analyzer.wcmesh.com/#/live",
    badge: "MeshView",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "analyzer.wcmesh.com",
    note: "WCMesh — West Coast USA",
    noteUrl: "https://analyzer.wcmesh.com/#/live",
    addedAt: "2026-06-09",
    verifiedAt: "2026-06-09",
  },
  {
    id: "corescope-letsmesh",
    title: "MeshCore Analyzer — LetsMesh.net",
    subtitle: "CoreScope — LetsMesh Network",
    description:
      "Live MeshCore CoreScope analyzer for the LetsMesh.net network. Browse repeater nodes, track channel activity, and monitor network health across the LetsMesh community.",
    url: "https://analyzer.letsmesh.net/nodes/repeaters",
    badge: "MeshView",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "analyzer.letsmesh.net",
    note: "LetsMesh.net",
    noteUrl: "https://analyzer.letsmesh.net/nodes/repeaters",
    addedAt: "2026-06-09",
    verifiedAt: "2026-06-09",
  },
  {
    id: "corescope-letsmesh-forum",
    title: "MeshCore Analyzer — LetsMesh Forum",
    subtitle: "Forum — LetsMesh Community",
    description:
      "The LetsMesh community forum, linked from the MeshCore Analyzer. Discuss MeshCore topics, share network updates, and connect with the LetsMesh community.",
    url: "https://forum.letsmesh.net/?utm_source=analyzer&utm_medium=nav",
    badge: "Community",
    badgeColor: "green",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "forum.letsmesh.net",
    note: "LetsMesh Forum",
    noteUrl: "https://forum.letsmesh.net/",
    addedAt: "2026-06-09",
    verifiedAt: "2026-06-09",
  },
  {
    id: "corescope-meshcore-ca-live",
    title: "MeshCore.ca — CoreScope Live",
    subtitle: "CoreScope — 🇨🇦 MeshCore Canada",
    description:
      "Live MeshCore CoreScope analyzer for the MeshCore Canada community. Monitor real-time node activity, channel traffic, and mesh connectivity across the Canadian MeshCore network.",
    url: "https://live.meshcore.ca/#/live",
    badge: "MeshView",
    badgeColor: "violet",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "live.meshcore.ca",
    note: "MeshCore Canada",
    noteUrl: "https://live.meshcore.ca/#/live",
    addedAt: "2026-06-09",
    verifiedAt: "2026-06-09",
  },
  {
        id: "corescope-cartolive-canada",
    title: "MeshCore Canada — CartoLive",
    subtitle: "CoreScope Map — 🇨🇦 Canadaverse",
    description:
      "CartoLive is a real-time MeshCore node map for the Canadaverse network. Visualise live node positions, signal paths, and mesh topology across the Canadian MeshCore community.",
    url: "https://carto.canadaverse.org/",
    badge: "Map",
    badgeColor: "emerald",
    icon: <MapPinIcon className="w-6 h-6" />,
    tag: "carto.canadaverse.org",
    note: "Canadaverse",
    noteUrl: "https://canadaverse.org/",
    addedAt: "2026-06-09",
    verifiedAt: "2026-06-09",
  },
  {
    id: "corescope-nebraskamesh",
    title: "NebraskaMesh — CoreScope Analyzer",
    subtitle: "CoreScope MeshCore Analyzer — Nebraska",
    description:
      "Nebraska MeshCore Analyzer powered by CoreScope. Real-time analysis of MeshCore LoRa mesh traffic across the Nebraska mesh network. Maintained by @DOS_.",
    url: "https://analyzer.nebraskamesh.net/",
    badge: "Dashboard",
    badgeColor: "rose",
    icon: <AnalyzerIcon className="w-6 h-6" />,
    tag: "analyzer.nebraskamesh.net",
    note: "By @DOS_",
    noteUrl: "https://analyzer.nebraskamesh.net/",
    addedAt: "2026-07-02",
    verifiedAt: "2026-07-02",
  },
  {
    id: "corescope-yyc-live",
    title: "YYC MeshCore Network — CoreScope",
    subtitle: "CoreScope — 🇨🇦 Calgary, Alberta",
    description:
      "Real-time MeshCore LoRa mesh network analyzer for the YYC Calgary network. Live view of node activity, RF links, packet flow, and mesh topology across the Calgary MeshCore community.",
    url: "https://corescopeyyc.meshmonitoring.com/#/live",
    badge: "Dashboard",
    badgeColor: "rose",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "corescopeyyc.meshmonitoring.com",
    note: "YYC Calgary",
    noteUrl: "https://corescopeyyc.meshmonitoring.com/#/live",
    addedAt: "2026-07-01",
    verifiedAt: "2026-07-01",
  },
  {
    id: "corescope-yyc-map",
    title: "YYC MeshCore Network — CoreScope Map",
    subtitle: "CoreScope Node Map — 🇨🇦 Calgary, Alberta",
    description:
      "Interactive node map for the YYC Calgary MeshCore network. See where active nodes and observers are located across the Calgary metro area, visualise coverage areas, and explore mesh topology at a glance.",
    url: "https://corescopeyyc.meshmonitoring.com/#/map",
    badge: "Map",
    badgeColor: "emerald",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "corescopeyyc.meshmonitoring.com",
    note: "YYC Calgary",
    noteUrl: "https://corescopeyyc.meshmonitoring.com/#/map",
    addedAt: "2026-07-01",
    verifiedAt: "2026-07-01",
  },
  {
    id: "corescope-yyc-observers",
    title: "YYC MeshCore Network — CoreScope Observers",
    subtitle: "CoreScope Observer Network — 🇨🇦 Calgary, Alberta",
    description:
      "View all active CoreScope observer nodes contributing data to the YYC Calgary MeshCore network. Each observer is an MQTT-connected MeshCore node reporting packets it hears, enabling network-wide analysis and coverage mapping across the Calgary mesh.",
    url: "https://corescopeyyc.meshmonitoring.com/#/observers",
    badge: "Monitor",
    badgeColor: "violet",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "corescopeyyc.meshmonitoring.com",
    note: "YYC Calgary",
    noteUrl: "https://corescopeyyc.meshmonitoring.com/#/observers",
    addedAt: "2026-07-01",
    verifiedAt: "2026-07-01",
  },
  {
    id: "corescope-yyc-channels",
    title: "YYC MeshCore Network — CoreScope Channels",
    subtitle: "CoreScope Channel Directory — 🇨🇦 Calgary, Alberta",
    description:
      "Browse all active MeshCore channels heard by observer nodes across the YYC Calgary network. Lists channel names, activity levels, and the nodes using them — a live directory of community conversations flowing through the Calgary MeshCore mesh.",
    url: "https://corescopeyyc.meshmonitoring.com/#/channels",
    badge: "Info",
    badgeColor: "teal",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "corescopeyyc.meshmonitoring.com",
    note: "YYC Calgary",
    noteUrl: "https://corescopeyyc.meshmonitoring.com/#/channels",
    addedAt: "2026-07-02",
    verifiedAt: "2026-07-02",
  },
  // Canadaverse Extended additions
  {
    id: "canadaverse-meshmon",
    title: "Canadaverse Mesh Monitor",
    subtitle: "MeshMonitor — 🇨🇦 Canadaverse",
    description:
      "MeshMonitor instance for the Canadaverse network. Real-time monitoring of MeshCore node health, packet activity, and network coverage across the Canadaverse mesh.",
    url: "https://meshmon.canadaverse.org/",
    badge: "MeshMonitor",
    badgeColor: "rose",
    icon: <HeartbeatIcon className="w-6 h-6" />,
    tag: "meshmon.canadaverse.org",
    note: "Canadaverse",
    noteUrl: "https://canadaverse.org/",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
  {
    id: "canadaverse-release-radar",
    title: "Release Impact Radar",
    subtitle: "MeshCore Release Review — 🇨🇦 Canadaverse",
    description:
      "MeshCore release and impact review for the Canadaverse network. Tracks firmware releases, evaluates their impact on the Canadian MeshCore mesh, and provides a timeline of changes affecting the community.",
    url: "https://canadaverse.org/meshcore/radar/",
    badge: "Dashboard",
    badgeColor: "blue",
    icon: <AnalyzerIcon className="w-6 h-6" />,
    tag: "canadaverse.org",
    note: "Canadaverse",
    noteUrl: "https://canadaverse.org/",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
  {
    id: "beacon-canadaverse",
    title: "Beacon — Canadaverse",
    subtitle: "MeshCore Beacon — 🇨🇦 Canadaverse",
    description:
      "Beacon for Canadaverse-linked resources. A MeshCore Network Analyzer providing a live map and hub aggregating links, tools, and services connected to the Canadaverse MeshCore ecosystem.",
    url: "https://beacon.canadaverse.org/?tab=Map",
    badge: "Dashboard",
    badgeColor: "indigo",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "beacon.canadaverse.org",
    note: "Canadaverse",
    noteUrl: "https://canadaverse.org/",
    addedAt: "2026-06-30",
    verifiedAt: "2026-06-30",
  },
  // MeshCore Canada additions
  {
    id: "beacon-meshcore-ca",
    title: "Beacon — MeshCore Canada",
    subtitle: "MeshCore Beacon — 🇨🇦 MeshCore Canada",
    description:
      "BEACON MeshCore Network Analyzer for MeshCore Canada. Dev environment for MeshCore Canada — a live map and network analyzer providing real-time visibility into the Canadian MeshCore network, supporting new features and integrations.",
    url: "https://dev.meshcore.ca/?tab=Map",
    badge: "Dashboard",
    badgeColor: "indigo",
    icon: <NetworkIcon className="w-6 h-6" />,
    tag: "dev.meshcore.ca",
    note: "MeshCore Canada",
    noteUrl: "https://live.meshcore.ca/#/home",
    addedAt: "2026-06-30",
    verifiedAt: "2026-06-30",
  },
  // Krabs Lagoon
  {
    id: "krabs-lagoon",
    title: "Krabs Lagoon",
    subtitle: "Live MeshCore Canada — 🇨🇦 Canadaverse",
    description:
      "Live MeshCore Canada view showing active citizens, RF links, and neighbourhoods around the lagoon. A real-time visualisation of the Canadaverse mesh topology centred on the Krabs Lagoon node cluster.",
    url: "https://canadaverse.org/krab/lagoon/",
    badge: "Map",
    badgeColor: "emerald",
    icon: <MapPinIcon className="w-6 h-6" />,
    tag: "canadaverse.org",
    note: "Canadaverse",
    noteUrl: "https://canadaverse.org/",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
  {
    id: "krabs-lagoon-room",
    title: "Krabs Lagoon Room",
    subtitle: "Read-Only Room — 🇨🇦 Canadaverse",
    description:
      "Read-only room chat, packet activity, heard nodes, and observer health for the Krabs Lagoon area. A terminal-style view of real-time mesh activity from the Canadaverse Krabs Lagoon node cluster.",
    url: "https://term.canadaverse.org/",
    badge: "Chat",
    badgeColor: "sky",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "term.canadaverse.org",
    note: "Canadaverse",
    noteUrl: "https://canadaverse.org/",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
];
// ─── USA Meshtastic Networks ────────────────────────────────────────────────────

const usaServices: ServiceCard[] = [
  {
    id: "usmme-dashboard",
    title: "msh/US Meshtastic Metrics Exporter",
    subtitle: "Grafana Dashboard — USA Network",
    description:
      "Grafana dashboard for the msh/US Meshtastic Metrics Exporter. Visualise live and historical node metrics, packet rates, signal strength, and network health across the US Meshtastic mesh network. Guest access available with credentials guest / guest.",
    url: "https://usmme.meshmonitoring.com/login",
    badge: "Dashboard",
    badgeColor: "rose",
    icon: <DashboardIcon className="w-6 h-6" />,
    tag: "usmme.meshmonitoring.com",
    note: "Login: guest / guest",
    noteUrl: "https://usmme.meshmonitoring.com/login",
    addedAt: "2026-05-10",
    verifiedAt: "2026-05-10",
  },
  {
    id: "sf-bay-area",
    title: "SF Bay Area Mesh",
    subtitle: "San Francisco Bay Area — USA",
    description:
      "Meshtastic mesh network viewer for the San Francisco Bay Area. Explore active nodes, signal reports, and network activity across the Bay Area mesh community.",
    url: "https://meshview.bayme.sh",
    badge: "MeshView",
    badgeColor: "sky",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "meshview.bayme.sh",
  },
  {
    id: "sacramento-valley",
    title: "Sacramento Valley Mesh",
    subtitle: "Sacramento Valley — USA",
    description:
      "Meshtastic mesh network viewer for the Sacramento Valley region. Monitor local nodes, trace routes, and track network coverage across the Sacramento Valley mesh.",
    url: "https://www.svme.sh",
    badge: "MeshView",
    badgeColor: "sky",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "svme.sh",
  },
  {
    id: "new-york-mesh",
    title: "New York Mesh",
    subtitle: "New York — USA",
    description:
      "Meshtastic mesh network viewer for the New York area. Explore active nodes, message traffic, and signal coverage across the New York Meshtastic community.",
    url: "https://meshview.nyme.sh",
    badge: "MeshView",
    badgeColor: "sky",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "meshview.nyme.sh",
  },
  {
    id: "nyme-sh",
    title: "NYmesh",
    subtitle: "New York City Metro — USA",
    description:
      "A group of Meshtastic enthusiasts based in the New York City metro area. Open to anyone curious about Meshtastic or mesh radio technologies. Join their Discord community to connect with the crew and explore the NYC mesh.",
    url: "https://nyme.sh/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "nyme.sh",
    addedAt: "2026-04-10",
    verifiedAt: "2026-04-10",
  },
  {
    id: "cnymesh",
    title: "CNYmesh",
    subtitle: "Central New York — USA",
    description:
      "Building a community-powered Meshtastic mesh network across the Syracuse region — covering Onondaga, Oswego, Madison, Oneida, Cayuga, and Cortland counties — with connections to Rochester, Buffalo, Ithaca, and Albany.",
    url: "https://cnymesh.org/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "cnymesh.org",
    addedAt: "2026-04-10",
    verifiedAt: "2026-04-10",
  },
  {
    id: "nyc-mesh-wifi",
    title: "NYC Mesh WiFi Network",
    subtitle: "New York City — USA",
    description:
      "A diverse group of volunteers dedicated to ending the digital divide and extending high-speed, reliable internet to all New Yorkers. A neutral community network that does not monitor, collect, store or block any user data or content.",
    url: "https://www.nycmesh.net/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "nycmesh.net",
    addedAt: "2026-04-10",
    verifiedAt: "2026-04-10",
  },
  {
    id: "mesh-ny-chat",
    title: "Mesh NY — Chat",
    subtitle: "New York — USA",
    description:
      "Real-time data from the big apple. Malla view of nyme.sh — live chat stream from the New York Meshtastic network.",
    url: "https://malla.nyme.sh/chat",
    badge: "Chat",
    badgeColor: "cyan",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "malla.nyme.sh",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  // Adjacent Meshes — Buffalo
  {
    id: "buffalora-snydermesh",
    title: "BuffaLoRa & SnyderMesh",
    subtitle: "Buffalo, NY — USA",
    description:
      "Community mesh network serving the Buffalo, NY area. BuffaLoRa and SnyderMesh are local Meshtastic groups building coverage across Western New York.",
    url: "https://buffalora.org/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "buffalora.org",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  {
    id: "discord-buffalo-ny",
    title: "Meshtastic Discord — Buffalo",
    subtitle: "Buffalo, NY — USA",
    description:
      "Official Meshtastic Discord channel for Western NY / Buffalo. Join the community under Social → Connect → US - NY - Western.",
    url: "https://discord.com/channels/867578229534359593/1214181209597280357",
    badge: "Social",
    badgeColor: "violet",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "discord.com",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  // Adjacent Meshes — Capital Region & Hudson Valley
  {
    id: "upstatemesh",
    title: "Upstate Mesh",
    subtitle: "Capital Region & Hudson Valley, NY — USA",
    description:
      "Community Meshtastic mesh network covering the Capital Region and Hudson Valley area of upstate New York.",
    url: "https://upstatemesh.org/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "upstatemesh.org",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  {
    id: "discord-capital-region-ny",
    title: "Meshtastic Discord — Capital Region & Hudson Valley",
    subtitle: "Capital Region, NY — USA",
    description:
      "Official Meshtastic Discord channel for the NY Capital Region and Hudson Valley. Join under Social → Connect → US - NY Capital Region and Hudson Valley.",
    url: "https://discord.com/channels/867578229534359593/1282698033657811105",
    badge: "Social",
    badgeColor: "violet",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "discord.com",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  // Adjacent Meshes — Long Island
  {
    id: "discord-long-island-ny",
    title: "Meshtastic Discord — Long Island",
    subtitle: "Suffolk / Nassau / Queens, NY — USA",
    description:
      "Official Meshtastic Discord channel for Long Island (Suffolk, Nassau, Queens). Join under Social → Connect → US NY - Long Island Suffolk/Nassau/Queens.",
    url: "https://discord.com/channels/867578229534359593/1292647069256913031",
    badge: "Social",
    badgeColor: "violet",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "discord.com",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  // Adjacent Meshes — Rochester
  {
    id: "discord-rochester-ny",
    title: "Meshtastic Discord — Rochester",
    subtitle: "Rochester, NY — USA",
    description:
      "Official Meshtastic Discord channel for Rochester, NY. Join under Social → Connect → US-Rochester, NY.",
    url: "https://discord.com/channels/867578229534359593/1292647069256913031",
    badge: "Social",
    badgeColor: "violet",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "discord.com",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  // Adjacent Meshes — Sullivan County & Southern Catskills
  {
    id: "kaatskills-mesh",
    title: "Kaatskills Mesh",
    subtitle: "Sullivan County & Southern Catskills, NY — USA",
    description:
      "Community Meshtastic mesh network covering Sullivan County and the Southern Catskills region of New York.",
    url: "https://kmesh.us/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "kmesh.us",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  {
    id: "hudson-hams-discord",
    title: "Hudson Hams Discord",
    subtitle: "Sullivan County & Southern Catskills, NY — USA",
    description:
      "Discord community for Hudson Hams — amateur radio and Meshtastic operators in the Sullivan County and Southern Catskills area.",
    url: "https://discord.gg/2J6BuhR",
    badge: "Social",
    badgeColor: "violet",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "discord.gg",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  // Adjacent Meshes — Westchester
  {
    id: "discord-westchester-ny",
    title: "Meshtastic Discord — Westchester County",
    subtitle: "Westchester County, NY — USA",
    description:
      "Official Meshtastic Discord channel for Westchester County, NY. Join under Social → Connect → US - NY - Westchester County.",
    url: "https://discord.com/channels/867578229534359593/1383046714763509910",
    badge: "Social",
    badgeColor: "violet",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "discord.com",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  // Adjacent Meshes — New Jersey
  {
    id: "cnjmesh",
    title: "Central NJ Mesh",
    subtitle: "New Jersey — USA",
    description:
      "Community Meshtastic mesh network serving Central New Jersey.",
    url: "https://cnjmesh.me/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "cnjmesh.me",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  {
    id: "forest-edge-nj",
    title: "Forest Edge Mesh",
    subtitle: "New Jersey — USA",
    description:
      "Community Meshtastic mesh network in New Jersey — Forest Edge node cluster.",
    url: "https://forest-edge.info/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "forest-edge.info",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  // Adjacent Meshes — Connecticut
  {
    id: "ctmesh",
    title: "CT Mesh (Statewide)",
    subtitle: "Connecticut — USA",
    description:
      "Statewide Meshtastic mesh network covering Connecticut. Building community-powered mesh coverage across the state.",
    url: "https://ctmesh.org/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "ctmesh.org",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  {
    id: "ctmesh-discord",
    title: "CT Mesh Discord",
    subtitle: "Connecticut — USA",
    description:
      "Official Discord community for CT Mesh — the statewide Connecticut Meshtastic network.",
    url: "https://discord.gg/m4F328as3K",
    badge: "Social",
    badgeColor: "violet",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "discord.gg",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  // Philadelphia / Delaware Valley
  {
    id: "phillymesh",
    title: "Philly Mesh",
    subtitle: "Philadelphia / Delaware Valley — USA",
    description:
      "Community hub for Meshtastic and mesh networking enthusiasts in the Philadelphia area. Revived as the go-to resource for local Meshtastic users across the Philly metro and Delaware Valley.",
    url: "https://phillymesh.net/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "phillymesh.net",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  {
    id: "philly-radio-discord",
    title: "Philly Radio & Meshtastic Discord",
    subtitle: "Philadelphia / Delaware Valley — USA",
    description:
      "The primary Discord server for Meshtastic and radio enthusiasts in the Philadelphia area (PRM). Join to connect with local operators and get help getting started.",
    url: "https://discord.gg/MWWbAkRR9v",
    badge: "Social",
    badgeColor: "violet",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "discord.gg",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  {
    id: "discord-philly-pa",
    title: "Meshtastic Discord — Philadelphia PA/Delaware Valley",
    subtitle: "Philadelphia / Delaware Valley — USA",
    description:
      "Official Meshtastic Discord channel for the PA/Delaware Valley region. Join under Social → Connect → US - Philadelphia PA/Delaware Valley.",
    url: "https://discord.com/channels/867578229534359593/1280671409995255809",
    badge: "Social",
    badgeColor: "violet",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "discord.com",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  {
    id: "delaware-mesh",
    title: "Delaware Meshtastic (deme.sh)",
    subtitle: "Delaware — USA",
    description:
      "Delaware Meshtastic community group on Facebook, also accessible at deme.sh. The Philly mesh connects to Delaware nodes about once a month through propagation or node flyovers.",
    url: "https://deme.sh/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "deme.sh",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  {
    id: "wpamesh",
    title: "WPAMesh",
    subtitle: "Western Pennsylvania — USA",
    description:
      "Community Meshtastic mesh network for Western Pennsylvania (Pittsburgh / Yinzer area). Includes a Discord server as their main communication platform.",
    url: "https://wpamesh.net/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "wpamesh.net",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  // New England
  {
    id: "bostonmesh",
    title: "Boston Mesh",
    subtitle: "Massachusetts — USA",
    description:
      "Community Meshtastic mesh network for the Boston and Greater Massachusetts area. Connecting operators across the Bay State.",
    url: "https://bostonmesh.org/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "bostonmesh.org",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  {
    id: "discord-ma-meshtastic",
    title: "Meshtastic Discord — Massachusetts",
    subtitle: "Massachusetts — USA",
    description:
      "Official Meshtastic Discord channel for Massachusetts. Join under Social → Connect → US - Massachusetts.",
    url: "https://discord.com/invite/ktMAKGBnBs",
    badge: "Social",
    badgeColor: "violet",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "discord.com",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  {
    id: "rimesh",
    title: "Rhode Island Mesh",
    subtitle: "Rhode Island — USA",
    description:
      "Community Meshtastic mesh network for Rhode Island. Building local coverage across the Ocean State.",
    url: "https://discord.com/invite/ktMAKGBnBs",
    badge: "Social",
    badgeColor: "violet",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "discord.com",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  {
    id: "vtmesh",
    title: "Vermont Mesh",
    subtitle: "Vermont — USA",
    description:
      "Community Meshtastic mesh network for Vermont. Connecting operators across the Green Mountain State.",
    url: "https://discord.com/invite/ktMAKGBnBs",
    badge: "Social",
    badgeColor: "violet",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "discord.com",
    addedAt: "2026-04-16",
    verifiedAt: "2026-04-16",
  },
  {
    id: "los-angeles-mesh",
    title: "SoCal Mesh",
    subtitle: "Los Angeles — USA",
    description:
      "Meshtastic mesh network viewer for the Southern California / Los Angeles area. Track nodes, signal reports, and mesh activity across the SoCal Meshtastic network.",
    url: "https://meshview.socalmesh.org",
    badge: "MeshView",
    badgeColor: "sky",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "meshview.socalmesh.org",
  },
  {
    id: "western-pa-mesh",
    title: "Western PA Mesh",
    subtitle: "Western Pennsylvania — USA",
    description:
      "Interactive map and node viewer for the Western Pennsylvania Meshtastic mesh network. Monitor local nodes and network coverage across the WPA mesh community.",
    url: "https://map.wpamesh.net",
    badge: "Map",
    badgeColor: "violet",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "map.wpamesh.net",
  },
  {
    id: "chicago-mesh",
    title: "Chicagoland Mesh",
    subtitle: "Chicago — USA",
    description:
      "Meshtastic mesh network viewer for the Chicagoland area. Explore active nodes, signal reports, and network activity across the Chicago and surrounding area mesh community.",
    url: "https://meshview.chicagolandmesh.org",
    badge: "MeshView",
    badgeColor: "sky",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "meshview.chicagolandmesh.org",
  },
  {
    id: "salt-lake-city-mesh",
    title: "Freq51 Mesh",
    subtitle: "Salt Lake City — USA",
    description:
      "Meshtastic mesh network viewer for the Salt Lake City area. Monitor nodes, signal coverage, and mesh activity across the Freq51 Meshtastic community in Utah.",
    url: "https://meshview.freq51.net/",
    badge: "MeshView",
    badgeColor: "sky",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "meshview.freq51.net",
  },
  {
    id: "north-georgia-mesh",
    title: "Mountain Mesh",
    subtitle: "North Georgia / East Tennessee — USA",
    description:
      "Meshtastic mesh network viewer for the North Georgia and East Tennessee mountain region. Explore nodes and signal coverage across the mtnme.sh mesh community.",
    url: "https://view.mtnme.sh",
    badge: "MeshView",
    badgeColor: "sky",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "view.mtnme.sh",
    addedAt: "2026-06-10",
  },
  {
    id: "north-georgia-mesh-chat",
    title: "Mountain Mesh — Chat",
    subtitle: "North Georgia / East Tennessee — USA",
    description:
      "Real-time Meshtastic chat stream for the Mountain Mesh community covering North Georgia and East Tennessee. Watch live messages from mesh operators across the mtnme.sh network.",
    url: "https://view.mtnme.sh/chat",
    badge: "Chat",
    badgeColor: "sky",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "view.mtnme.sh",
    addedAt: "2026-06-10",
    note: "Network: Mountain Mesh — MtnMe.sh",
    noteUrl: "https://mtnme.sh",
  },
  {
    id: "pioneer-valley-mesh",
    title: "Pioneer Valley Mesh",
    subtitle: "Massachusetts — USA",
    description:
      "Meshtastic mesh network viewer for the Pioneer Valley region of Massachusetts. Track active nodes and network coverage across the PV Mesh community.",
    url: "https://meshview.pvmesh.org",
    badge: "MeshView",
    badgeColor: "sky",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "meshview.pvmesh.org",
  },
  {
    id: "louisiana-mesh",
    title: "Louisiana Mesh",
    subtitle: "Louisiana — USA",
    description:
      "Meshtastic mesh network viewer for Louisiana. Monitor active nodes, signal reports, and mesh activity across the Louisiana Meshtastic community.",
    url: "https://meshview.louisianamesh.org",
    badge: "MeshView",
    badgeColor: "sky",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "meshview.louisianamesh.org",
  },
  {
    id: "sw-louisiana-mesh",
    title: "SW Louisiana Mesh",
    subtitle: "Southwest Louisiana — USA",
    description:
      "Meshtastic mesh network hub for Southwest Louisiana. Connect with local mesh operators and explore the SWLA mesh network coverage and community resources.",
    url: "https://www.swlamesh.com",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "swlamesh.com",
  },
  {
    id: "oregon-mesh",
    title: "Oregon Mesh",
    subtitle: "Oregon — USA",
    description:
      "Meshtastic mesh network viewer for Oregon. Explore active nodes, signal reports, and network coverage across the Oregon Meshtastic community.",
    url: "https://meshview.meshoregon.com",
    badge: "MeshView",
    badgeColor: "sky",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "meshview.meshoregon.com",
  },
  {
    id: "georgia-mesh",
    title: "Georgia Mesh",
    subtitle: "Georgia — USA",
    description:
      "Meshtastic mesh network viewer for Georgia. Monitor active nodes, signal coverage, and mesh activity across the GA Mesh Meshtastic community.",
    url: "https://meshview.gamesh.net",
    badge: "MeshView",
    badgeColor: "sky",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "meshview.gamesh.net",
  },
  {
    id: "meshsense",
    title: "MeshSense",
    subtitle: "Network Monitor & Visualizer",
    description:
      "A simple, open-source application that monitors, maps, and graphically displays all the vital stats of your area's Meshtastic network — including connected nodes, signal reports, trace routes, and more.",
    url: "https://meshsense.affirmatech.com/",
    badge: "Software",
    badgeColor: "amber",
    icon: <AnalyzerIcon className="w-6 h-6" />,
    tag: "meshsense.affirmatech.com",
  },
  {
    id: "south-florida-mesh",
    title: "South Florida Mesh",
    subtitle: "South Florida — USA",
    description:
      "Monitoring the South Florida Meshtastic network with real-time updates and comprehensive coverage.",
    url: "https://meshmonitor.yeraze.com/",
    badge: "MeshMonitor",
    badgeColor: "rose",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "areyoumeshingwith.us",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
    note: "Network: Are You Meshing With Us? — areyoumeshingwith.us",
  },
  {
    id: "tampa-bay-mesh",
    title: "Tampa Bay Area Mesh",
    subtitle: "Tampa Bay, Florida — USA",
    description:
      "Monitoring the Tampa Bay Area and surrounding Meshtastic Network with real-time updates and comprehensive coverage.",
    url: "https://mesh.axiom-labs.dev/",
    badge: "MeshMonitor",
    badgeColor: "rose",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "areyoumeshingwith.us",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
    note: "Network: Are You Meshing With Us? — areyoumeshingwith.us",
  },
  {
    id: "central-oregon-mesh",
    title: "Central Oregon Mesh",
    subtitle: "Central Oregon — USA",
    description:
      "Community-maintained MeshMonitor instance monitoring the Central Oregon Meshtastic network.",
    url: "http://192.81.132.42:8080/",
    badge: "MeshMonitor",
    badgeColor: "rose",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "Central Oregon, US",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
  },
  {
    id: "kansas-city-mesh",
    title: "Kansas City Mesh",
    subtitle: "Kansas City — USA",
    description:
      "Monitoring the Kansas City Meshtastic network with real-time updates and comprehensive coverage.",
    url: "https://map.kansascitymesh.live/",
    badge: "MeshMonitor",
    badgeColor: "rose",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "kansascitymesh.live",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
    note: "Network: Kansas City Mesh",
  },
  {
    id: "milwaukee-mesh",
    title: "Milwaukee City Mesh",
    subtitle: "Milwaukee, Wisconsin — USA",
    description:
      "Monitoring Milwaukee City mesh network.",
    url: "https://mkemesh.my.id/",
    badge: "MeshMonitor",
    badgeColor: "rose",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "meshconsin.org",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
    note: "Network: Meshconsin — meshconsin.org",
  },
  {
    id: "nwi-mesh",
    title: "NWI Mesh Net",
    subtitle: "Northwest Indiana — USA",
    description:
      "A regional mesh network serving Northwest Indiana (Lake, Porter, Newton, Jasper, and LaPorte counties) with a cross-lake link extending connectivity to Chicago.",
    url: "https://meshview.nwimesh.net/",
    badge: "MeshMonitor",
    badgeColor: "rose",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "nwimesh.net",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
    note: "Network: NWIMesh.net — nwimesh.net",
  },
  {
    id: "indiana-mesh",
    title: "Indiana Mesh",
    subtitle: "Indiana — USA",
    description:
      "Monitoring the State of Indiana Meshtastic Network with real-time updates and comprehensive coverage.",
    url: "https://meshmap.tranziq.net/",
    badge: "MeshMonitor",
    badgeColor: "rose",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "cimesh.net",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
    note: "Network: CIMesh — cimesh.net",
  },
  {
    id: "tulsa-mesh",
    title: "Tulsa/Broken Arrow Mesh",
    subtitle: "Tulsa/Broken Arrow, Oklahoma — USA",
    description:
      "Monitoring the Tulsa and Broken Arrow area Meshtastic network.",
    url: "https://mesh.b33rman.com/",
    badge: "MeshMonitor",
    badgeColor: "rose",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "tulsa-meshtastic.com",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
    note: "Networks: Tulsa Meshtastic — tulsa-meshtastic.com | OKMesh — okmesh.org",
  },
  {
    id: "central-valley-mesh",
    title: "Central Valley Mesh",
    subtitle: "Central Valley, California — USA",
    description:
      "MeshInfo-powered map and monitoring dashboard for the Central Valley Meshtastic mesh network in California.",
    url: "https://meshinfo.cvme.sh/map",
    badge: "MeshInfo",
    badgeColor: "emerald",
    icon: <MapIcon className="w-6 h-6" />,
    tag: "meshinfo.cvme.sh",
    addedAt: "2026-04-03",
    verifiedAt: '2026-04-03',
  },
  {
    id: "tahoe-mesh",
    title: "Tahoe Mesh",
    subtitle: "Lake Tahoe Basin, California/Nevada — USA",
    description:
      "Community site documenting, promoting, and providing information about the deployment of Meshtastic in the Lake Tahoe Basin. A hub for local mesh operators and outdoor enthusiasts exploring off-grid mesh communications in the Sierra Nevada.",
    url: "https://tahoemesh.org/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "tahoemesh.org",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "are-you-meshing-with-us",
    title: "Are You Meshing With Us?",
    subtitle: "Florida — USA",
    description:
      "Community hub for the Florida Meshtastic mesh network, covering South Florida and the Tampa Bay Area. Provides resources, node maps, and information for mesh operators across the Sunshine State.",
    url: "https://areyoumeshingwith.us/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "areyoumeshingwith.us",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "florida-mesh-discord",
    title: "Florida Mesh",
    subtitle: "Discord Community",
    description:
      "Official Discord server for the Florida Mesh community — connect with mesh operators across the Sunshine State, share node updates, get setup help, and stay current with Florida mesh activity.",
    url: "https://discord.com/invite/floridamesh",
    badge: "Discord",
    badgeColor: "violet",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.032.054a19.9 19.9 0 0 0 5.993 3.03.077.077 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
    tag: "discord.com/invite/floridamesh",
    addedAt: "2026-05-08",
    verifiedAt: "2026-05-08",
    note: "Network: Are You Meshing With Us? — areyoumeshingwith.us",
  },
  {
    id: "florida-mesh-chat",
    title: "Florida Mesh — Live Chat Stream",
    subtitle: "Florida — USA",
    description:
      "Live Meshtastic chat stream for the Florida mesh network, powered by Malla. Monitor real-time messages from mesh operators across the Sunshine State.",
    url: "https://malla.areyoumeshingwith.us/chat",
    badge: "Chat",
    badgeColor: "sky",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "malla.areyoumeshingwith.us",
    addedAt: "2026-05-08",
    verifiedAt: "2026-05-08",
    note: "Network: Are You Meshing With Us? — areyoumeshingwith.us",
  },
  {
    id: "florida-mesh-firehose",
    title: "Florida Mesh — Live Packet Feed",
    subtitle: "Florida — USA",
    description:
      "Live Meshtastic packet firehose for the Florida mesh network, powered by Malla. Watch real-time packet traffic from nodes across the Sunshine State.",
    url: "https://malla.areyoumeshingwith.us/packets",
    badge: "Firehose",
    badgeColor: "amber",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "malla.areyoumeshingwith.us",
    addedAt: "2026-05-08",
    verifiedAt: "2026-05-08",
    note: "Network: Are You Meshing With Us? — areyoumeshingwith.us",
  },
  {
    id: "florida-mesh-map",
    title: "Florida Mesh — Node Map",
    subtitle: "Florida — USA",
    description:
      "Interactive live node map for the Florida Meshtastic mesh network. Explore active nodes, signal coverage, and network topology across the Sunshine State.",
    url: "https://map.areyoumeshingwith.us/",
    badge: "Map",
    badgeColor: "violet",
    icon: <MapPinIcon className="w-6 h-6" />,
    tag: "map.areyoumeshingwith.us",
    addedAt: "2026-05-08",
    verifiedAt: "2026-05-08",
    note: "Network: Are You Meshing With Us? — areyoumeshingwith.us",
  },
  {
    id: "okmesh",
    title: "OKMesh",
    subtitle: "Oklahoma — USA",
    description:
      "Community hub for the Oklahoma Meshtastic mesh network. Connects mesh operators across the state and provides resources for building and expanding the Oklahoma mesh.",
    url: "https://okmesh.org/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "okmesh.org",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "tulsa-meshtastic",
    title: "Tulsa Meshtastic",
    subtitle: "Tulsa, Oklahoma — USA",
    description:
      "Community hub for the Tulsa and Broken Arrow Meshtastic mesh network in Oklahoma. Supports local mesh operators and provides information on the Tulsa/OKMesh deployment.",
    url: "https://www.tulsa-meshtastic.com/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "tulsa-meshtastic.com",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "meshconsin",
    title: "Meshconsin",
    subtitle: "Wisconsin — USA",
    description:
      "Community hub for the Wisconsin Meshtastic mesh network. Connects mesh operators across the state, with a focus on the Milwaukee area and broader Wisconsin mesh community.",
    url: "https://meshconsin.org/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "meshconsin.org",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "nwimesh",
    title: "NWIMesh",
    subtitle: "Northwest Indiana — USA",
    description:
      "Community hub for the Northwest Indiana Meshtastic mesh network. Connects mesh operators across the NWI region and provides resources for building and expanding the local mesh.",
    url: "https://nwimesh.net/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "nwimesh.net",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "cimesh",
    title: "CIMesh",
    subtitle: "Indiana — USA",
    description:
      "Community hub for the Central Indiana Meshtastic mesh network. Supports local mesh operators across Indiana and provides information on the CIMesh deployment and coverage.",
    url: "https://cimesh.net/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "cimesh.net",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  {
    id: "kansas-city-mesh-community",
    title: "Kansas City Mesh",
    subtitle: "Kansas City, Missouri/Kansas — USA",
    description:
      "Community hub for the Kansas City Meshtastic mesh network spanning the Missouri/Kansas border. Provides resources, node maps, and information for mesh operators across the KC metro area.",
    url: "https://kansascitymesh.live/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "kansascitymesh.live",
    addedAt: "2026-04-06",
    verifiedAt: '2026-04-06',
  },
  // ── Southeast USA ──────────────────────────────────────────────────────────
  {
    id: "tennmesh",
    title: "TennMesh",
    subtitle: "Tennessee Meshtastic Community — USA",
    description:
      "Community hub for the Tennessee Meshtastic mesh network. Covers node maps, channel info, and resources for mesh operators across Tennessee, including Nashville, Memphis, Knoxville, and Chattanooga.",
    url: "https://tennmesh.com/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "tennmesh.com",
    addedAt: "2026-06-09",
    verifiedAt: "2026-06-09",
  },
  {
    id: "tennmesh-corescope",
    title: "TennMesh — CoreScope Live",
    subtitle: "Tennessee MeshCore Analyzer — CoreScope",
    description:
      "Live CoreScope MeshCore analyzer for the Tennessee mesh network. Stream real-time packet traffic, explore active channels, and monitor observer coverage across TennMesh.",
    url: "https://live.tennmesh.com/#/live",
    badge: "Dashboard",
    badgeColor: "orange",
    icon: <DashboardIcon className="w-6 h-6" />,
    tag: "live.tennmesh.com",
    addedAt: "2026-06-09",
    verifiedAt: "2026-06-09",
  },
  {
    id: "ncmesh",
    title: "NC Mesh",
    subtitle: "North Carolina Meshtastic Community — USA",
    description:
      "Community hub for the North Carolina Meshtastic mesh network. Provides node maps, channel resources, and community links for mesh operators across NC including Charlotte, Raleigh, Asheville, and the Research Triangle.",
    url: "https://ncmesh.net/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "ncmesh.net",
    addedAt: "2026-06-09",
    verifiedAt: "2026-06-09",
  },
  {
    id: "georgia-mesh-community",
    title: "Georgia Mesh",
    subtitle: "Georgia Meshtastic Community — USA",
    description:
      "Community hub for the Georgia Meshtastic mesh network. Covers Atlanta, Savannah, Augusta, and surrounding areas with node maps, channel information, and resources for mesh operators across the Peach State.",
    url: "https://georgiamesh.org/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "georgiamesh.org",
    addedAt: "2026-06-09",
    verifiedAt: "2026-06-09",
  },
  // Texas
  {
    id: "ntxmesh",
    title: "NTX Mesh — DFW / North Texas",
    subtitle: "Dallas-Fort Worth / North Texas — USA",
    description:
      "Community group building a mesh network of solar-powered Meshtastic and MeshCore radios across DFW and greater North Texas. Includes county-level modem preset maps, educational resources, and an active Discord community.",
    url: "https://ntxmesh.com",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "ntxmesh.com",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
  {
    id: "austin-mesh",
    title: "Austin Mesh",
    subtitle: "Austin, Texas — USA",
    description:
      "Community-driven free text messaging mesh network built on Meshtastic in Austin, TX. Active community with regular meetups, educational resources, and a growing network of nodes across the Austin metro area.",
    url: "https://austinmesh.org",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "austinmesh.org",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
  {
    id: "central-texas-mesh-discord",
    title: "Central Texas Mesh — Discord",
    subtitle: "Central Texas — USA",
    description:
      "Discord community for Central Texas Meshtastic mesh network operators. Connect with local mesh enthusiasts across the central Texas region.",
    url: "https://discord.gg/StsH5BncsW",
    badge: "Social",
    badgeColor: "violet",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "discord.gg",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
  {
    id: "cypress-texas-mesh",
    title: "Cypress, Texas Meshtastic Club",
    subtitle: "Cypress, Texas — USA",
    description:
      "Local Meshtastic club for the Cypress, Texas area. Building community mesh coverage in the northwest Houston suburbs.",
    url: "https://discord.gg/KzuwNRwE6q",
    badge: "Social",
    badgeColor: "violet",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "discord.gg",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
  // Las Vegas
  {
    id: "lasmesh-community",
    title: "Las Vegas Meshtastic Network",
    subtitle: "Las Vegas, Nevada — USA",
    description:
      "Join a decentralized, off-grid communication network powered by Meshtastic in Las Vegas. Whether you\u2019re hiking, off-roading, preparing for emergencies, or coordinating at a crowded event, LASmesh provides a resilient alternative when traditional networks become unreliable. Las Vegas\u2019 unique terrain and urban density make it a prime location for mesh experimentation.",
    url: "https://lasmesh.com/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "lasmesh.com",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
  {
    id: "lasmesh-discord",
    title: "LASmesh — Discord",
    subtitle: "Las Vegas Meshtastic Network — USA",
    description:
      "Official Discord community for the Las Vegas Meshtastic Network. Connect with local mesh operators, share node locations, discuss coverage, and coordinate the growing off-grid communication network across the Las Vegas metro area.",
    url: "https://lasmesh.com/#discord",
    badge: "Social",
    badgeColor: "violet",
    icon: <MessageSquareIcon className="w-6 h-6" />,
    tag: "lasmesh.com",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
  {
    id: "lasmesh-meshbot-dashboard",
    title: "LASmesh MeshBot Dashboard",
    subtitle: "Las Vegas Meshtastic Network — USA",
    description:
      "A live, interactive dashboard pulling real data directly from LASmesh Bot Nodes over the mesh. No MQTT. No cloud relays. Pure off-grid telemetry from the network itself. The LASmesh MeshBot is undergoing a major upgrade to deliver real-time bot node data across the Las Vegas mesh.",
    url: "https://lasmesh.com/#meshbot",
    badge: "Dashboard",
    badgeColor: "blue",
    icon: <DashboardIcon className="w-6 h-6" />,
    tag: "lasmesh.com",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
  {
    id: "nebraskamesh-community",
    title: "NebraskaMesh",
    subtitle: "Nebraska Meshtastic & MeshCore Community",
    description:
      "NebraskaMesh is the community hub for Meshtastic and MeshCore mesh networking across Nebraska. Explore the local mesh network, connect with operators, and track the growing off-grid communication infrastructure across the state. Home of the NebraskaMesh CoreScope Analyzer maintained by @DOS_.",
    url: "https://nebraskamesh.net/",
    badge: "Community",
    badgeColor: "green",
    icon: <GlobeIcon className="w-6 h-6" />,
    tag: "nebraskamesh.net",
    note: "By @DOS_",
    noteUrl: "https://nebraskamesh.net/",
    addedAt: "2026-07-02",
    verifiedAt: "2026-07-02",
  },
  {
    id: "lasmesh-nodes",
    title: "LASmesh Nodes",
    subtitle: "Las Vegas Meshtastic Network — USA",
    description:
      "Active and planned infrastructure nodes across the Las Vegas metro area. Track the expanding LASmesh backbone, including solar-powered relay nodes positioned across the unique terrain and urban landscape of greater Las Vegas.",
    url: "https://lasmesh.com/#nodes",
    badge: "MeshInfo",
    badgeColor: "cyan",
    icon: <RadioIcon className="w-6 h-6" />,
    tag: "lasmesh.com",
    addedAt: "2026-06-11",
    verifiedAt: "2026-06-11",
  },
];
const articleServices: ServiceCard[] = [
  {
    id: "meshtastic-chatbots",
    title: "Meshtastic: Getting Internet Info On The Trail",
    subtitle: "Community Article · Rob Cathy",
    description: "This article shows some interesting use cases for an AI-powered chat bot that can provide basic simple text information as long as there is a MQTT link configured correctly in the Meshtastic chain of radios. To try it yourself, you need to be able to see the node with your radio (e.g. WYK0 bot, WYK2 bot, WYK7 BBS, WYK8 AI bot and WYK10 BBS) or use MQTT to see the node in CanadaVerse network msh/CA on server mqtt.mt.gt, then send a direct message to that node with \"cmd\" as the only 3 letters.",
    url: "https://yesretired.com/mesthtastic-chatbots",
    badge: "Article",
    badgeColor: "orange",
    tag: "yesretired.com",
    note: "By Rob Cathy",
    noteUrl: "https://yesretired.com/author/rob",
    addedAt: "2026-04-04",
    verifiedAt: '2026-04-04',
  },
  {
    id: "mesh-radio-emergency",
    title: "Mesh Radio – Emergency Preparedness",
    subtitle: "Community Article · Rob Cathy",
    description: "For when no mobile phone service is available. An introduction to Meshtastic mesh radio as a resilient off-grid communication tool for emergency preparedness, hiking, and remote areas where cellular coverage fails.",
    url: "https://yesretired.com/meshtastic",
    badge: "Article",
    badgeColor: "orange",
    tag: "yesretired.com",
    note: "By Rob Cathy",
    noteUrl: "https://yesretired.com/author/rob",
    addedAt: "2026-04-04",
    verifiedAt: '2026-04-04',
  },
];

// ─── Animated mesh canvas ─────────────────────────────────────────────────────

function MeshCanvas() {
  useEffect(() => {
    const canvas = document.getElementById("mesh-canvas") as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = canvas.offsetWidth;
    let h = canvas.offsetHeight;
    canvas.width = w;
    canvas.height = h;

    const NODE_COUNT = 40;
    const MAX_DIST = 180;

    type Node = { x: number; y: number; vx: number; vy: number; r: number };
    const nodes: Node[] = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 1.5,
    }));

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.25;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(96, 165, 250, 0.7)";
        ctx.fill();

        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 4);
        grad.addColorStop(0, "rgba(96, 165, 250, 0.3)");
        grad.addColorStop(1, "rgba(96, 165, 250, 0)");
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 4, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      });

      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      });

      animId = requestAnimationFrame(draw);
    }

    draw();

    const handleResize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w;
      canvas.height = h;
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      id="mesh-canvas"
      className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
    />
  );
}

// ─── Service Card ─────────────────────────────────────────────────────────────

function ServiceCard({ card, index }: { card: ServiceCard; index: number }) {
  const delays = [
    "animation-delay-100",
    "animation-delay-200",
    "animation-delay-300",
    "animation-delay-400",
    "animation-delay-500",
    "animation-delay-600",
    "animation-delay-700",
  ];
  const delayClass = delays[index % delays.length];

  // "New" if addedAt is within the last 30 days
  const isNew = card.addedAt
    ? (Date.now() - new Date(card.addedAt).getTime()) < 30 * 24 * 60 * 60 * 1000
    : false;
  // "Stale" if verifiedAt is older than 90 days
  const isStale = card.verifiedAt
    ? (Date.now() - new Date(card.verifiedAt).getTime()) > 90 * 24 * 60 * 60 * 1000
    : false;

  return (
    <article
      data-resource-id={card.id}
      className={`group block opacity-0 animate-fade-up ${delayClass} cursor-pointer`}
    >
      <div
        className={`
          relative h-full rounded-2xl p-6 glass-card
          border border-white/8
          ${borderHoverStyles[card.badgeColor]}
          ${glowStyles[card.badgeColor]}
          transition-all duration-300 ease-out
        `}
      >
        {/* Top row */}
        <div className="flex items-start justify-between mb-5">
          <div className={`p-3 rounded-xl ${iconBgStyles[card.badgeColor]}`}>
            {card.icon ?? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
              </svg>
            )}
          </div>
          <div className="flex items-center gap-2">
            {isNew && (
              <span className="mono-label px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 animate-pulse">
                New
              </span>
            )}
            {isStale && (
              <span
                title={`Last verified ${card.verifiedAt} — may need re-checking`}
                className="mono-label px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400/80 border border-amber-500/25"
              >
                Needs check
              </span>
            )}
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className={`mono-label px-2.5 py-1 rounded-full text-xs font-medium ${badgeStyles[card.badgeColor]}`}>
              {card.badge}
            </span>
          </div>
        </div>

        {/* Title */}
        <div className="mb-3">
          <p className="mono-label text-white/40 uppercase tracking-widest text-xs mb-1">
            {card.title}
          </p>
          <h3 className="text-lg font-700 text-white leading-tight" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}>
            {card.subtitle}
          </h3>
        </div>

        {/* Description */}
        <p className="text-sm text-white/55 leading-relaxed mb-4">
          {card.description}
        </p>

        {/* Note (optional) */}
        {card.note && (
          <div className="mb-4 px-3 py-2 rounded-lg bg-white/4 border border-white/6">
            {card.noteUrl ? (
              <a
                href={card.noteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 mono-label text-sky-400/70 hover:text-sky-300 text-xs underline underline-offset-2 transition-colors duration-150"
              >
                {card.note}
              </a>
            ) : (
              <p className="mono-label text-white/40 text-xs">{card.note}</p>
            )}
          </div>
        )}

        {/* Second note (optional) */}
        {card.note2 && (
          <div className="mb-4 px-3 py-2 rounded-lg bg-white/4 border border-white/6">
            {card.note2Url ? (
              <a
                href={card.note2Url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 mono-label text-sky-400/70 hover:text-sky-300 text-xs underline underline-offset-2 transition-colors duration-150"
              >
                {card.note2}
              </a>
            ) : (
              <p className="mono-label text-white/40 text-xs">{card.note2}</p>
            )}
          </div>
        )}

        {/* QR code block (optional) */}
        {card.qrCode && card.qrLink && (
          <div className="mb-4 rounded-xl border border-white/8 bg-white/3 p-4 flex flex-col items-center gap-3">
            <a
              href={card.qrLink}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 block"
              title="Scan QR code or click to join YYCMesh radio settings"
            >
              <img
                src={card.qrCode}
                alt="YYCMesh radio settings QR code"
                loading="lazy"
                width="112"
                height="112"
                className="w-28 h-28 rounded-lg"
                style={{ filter: "invert(1)" }}
              />
            </a>
            <p className="mono-label text-white/35 text-xs text-center">{card.qrCaption ?? "Scan the QR code or click below to join directly:"}</p>
            <a
              href={card.qrLink}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 mono-label text-xs font-medium px-3 py-1.5 rounded-lg bg-sky-500/15 border border-sky-500/30 text-sky-300 hover:text-sky-200 hover:bg-sky-500/25 transition-all duration-150 tracking-widest uppercase"
            >
              YYCMESH RADIO SETTINGS
            </a>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-white/6">
          <span className="mono-label text-white/30 truncate max-w-[160px]">
            {card.tag}
          </span>
          <div className="flex items-center gap-2">
            {card.verifiedAt && (
              <span
                title={`Verified ${new Date(card.verifiedAt).toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric' })}`}
                className="mono-label text-[10px] text-white/25 flex items-center gap-1"
              >
                <svg className="w-3 h-3 text-emerald-500/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                {new Date(card.verifiedAt).toLocaleDateString('en-CA', { year: 'numeric', month: 'short' })}
              </span>
            )}
            <a
              href={card.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${card.title} — ${card.subtitle}`}
              className={`flex items-center gap-1.5 text-xs font-medium transition-colors duration-200 after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-sky-400 ${openTextStyles[card.badgeColor]}`}
            >
              Open
              <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

// ─── Stats bar ────────────────────────────────────────────────────────────────

function StatsBar() {
  const allCards = [...coreServices, ...communityServices, ...resourceServices, ...usaServices, ...articleServices];
  const count = allCards.length;
  const nonGeoExclude = new Set(['Dashboard','Mesh Bot','Python Automation Bot','Open Source Tools','Protocol Bridge','Network Analysis Tool','Network Monitor & Visualizer','Node Information Portal','Community Knowledge Base','Resource Index','Observer Zapp Mobile','Observer WYK0 Bot','YYC MeshCore Map','YYCMesh Community','Ottawa Mesh Community','GTA+ Community Hub','KW / NEOSG2 Region','Northern BC','by MeshNard','Discord Community','map.mt.gt','Meshtastic Network','Your mesh. Your data.','MeshCore','Python + MariaDB','RF Coverage Map']);
  const regionCount = new Set(allCards.map(c => c.subtitle).flatMap(s => {
    if (s.includes('\u2014')) {
      const parts = s.split('\u2014');
      const region = parts[parts.length - 1].trim();
      const r = region === 'USA' || region === 'Canada' ? parts[0].trim().replace(/^[^a-zA-Z]+/, '') : region;
      return [r === 'Calgary, AB' ? 'Calgary, Alberta' : r];
    }
    if (/^[A-Z][^\u2014]+,\s*[A-Z]{2,}$/.test(s.trim())) return [s.trim()];
    return [];
  }).filter(r => !nonGeoExclude.has(r))).size;

  return (
    <div className="flex flex-wrap items-center justify-center gap-8 py-6 opacity-0 animate-fade-up animation-delay-700">
      <div className="text-center group relative cursor-default">
        <div className="text-3xl font-800 gradient-text" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800 }}>
          {count}
        </div>
        <div className="mono-label text-white/40 mt-1">Listed Resources</div>
        {/* Breakdown tooltip */}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-52 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50">
          <div className="rounded-xl border border-white/10 bg-[oklch(0.13_0.01_265)] shadow-2xl p-3 text-left">
            <p className="mono-label text-white/30 text-xs uppercase tracking-widest mb-2">Breakdown</p>
            {([
              { label: 'Canada Core',  count: coreServices.length,      color: 'text-blue-400' },
              { label: 'Community',    count: communityServices.length,  color: 'text-cyan-400' },
              { label: 'Resources',    count: resourceServices.length,   color: 'text-amber-400' },
              { label: 'USA',          count: usaServices.length,        color: 'text-rose-400' },
              { label: 'Articles',     count: articleServices.length,    color: 'text-orange-400' },
            ] as const).map(row => (
              <div key={row.label} className="flex items-center justify-between py-0.5">
                <span className="text-white/50 text-xs">{row.label}</span>
                <span className={`mono-label text-xs font-semibold ${row.color}`}>{row.count}</span>
              </div>
            ))}
            <div className="mt-2 pt-2 border-t border-white/8 flex items-center justify-between">
              <span className="text-white/30 text-xs">Total</span>
              <span className="mono-label text-xs font-semibold text-white/70">{count}</span>
            </div>
          </div>
          <div className="w-2 h-2 bg-[oklch(0.13_0.01_265)] border-r border-b border-white/10 rotate-45 mx-auto -mt-1" />
        </div>
      </div>
      <div className="w-px h-10 bg-white/10 hidden sm:block" />
      <div className="text-center">
        <div className="text-3xl font-800 gradient-text" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800 }}>
          {regionCount}
        </div>
        <div className="mono-label text-white/40 mt-1">Regions</div>
      </div>
      <div className="w-px h-10 bg-white/10 hidden sm:block" />
      <div className="text-center">
        <div className="flex items-center gap-2 justify-center">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-3xl font-800 text-emerald-400" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800 }}>
            Live
          </span>
        </div>
        <div className="mono-label text-white/40 mt-1">All Feeds</div>
      </div>
      <div className="w-px h-10 bg-white/10 hidden sm:block" />
      <div className="text-center">
        <div className="text-3xl font-800 gradient-text" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800 }}>
          24/7
        </div>
        <div className="mono-label text-white/40 mt-1">Uptime</div>
      </div>
    </div>
  );
}

// ─── Section divider ──────────────────────────────────────────────────────────

function SectionDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <div className="flex-1 h-px bg-white/8" />
      <span className="mono-label text-white/30 text-xs uppercase tracking-widest px-3">{label}</span>
      <div className="flex-1 h-px bg-white/8" />
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

// ─── Search helpers ───────────────────────────────────────────────────────────

function matchesQuery(card: ServiceCard, q: string): boolean {
  if (!q) return true;
  const lower = q.toLowerCase();
  return (
    card.title.toLowerCase().includes(lower) ||
    card.subtitle.toLowerCase().includes(lower) ||
    card.description.toLowerCase().includes(lower) ||
    card.badge.toLowerCase().includes(lower) ||
    card.tag.toLowerCase().includes(lower) ||
    (card.note?.toLowerCase().includes(lower) ?? false)
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showSectionNav, setShowSectionNav] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("services");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeType, setActiveType] = useState<string>("All");
  const [filterKey, setFilterKey] = useState(0);
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest" | "az">("newest");

  function sortCards<T extends { title: string; addedAt?: string }>(cards: T[]): T[] {
    if (sortOrder === "az") return [...cards].sort((a, b) => a.title.localeCompare(b.title));
    if (sortOrder === "oldest") return [...cards].sort((a, b) => (a.addedAt ?? "").localeCompare(b.addedAt ?? ""));
    return [...cards].sort((a, b) => (b.addedAt ?? "").localeCompare(a.addedAt ?? ""));
  }
  const searchRef = useRef<HTMLInputElement>(null);

  const TYPE_PILLS = ["All", "New", "Verified", "Stale", "Social", "Firehose", "Chat", "Map", "MeshView", "MeshMonitor", "MeshInfo", "Community", "Dashboard", "Bot", "Tool", "Software", "Wardriving", "Relay", "Directory", "Telegram", "Discord", "Article", "GTA+", "CoreScope", "MeshCore Beacons", "PotatoMesh", "MeshCore", "Meshtastic"];

  function matchesType(card: ServiceCard): boolean {
    if (activeType === "All") return true;
    if (activeType === "GTA+") return card.tag === "cedarmesh.ca" || card.subtitle?.includes("Greater Toronto");
    if (activeType === "New") {
      if (!card.addedAt) return false;
      return (Date.now() - new Date(card.addedAt).getTime()) < 30 * 24 * 60 * 60 * 1000;
    }
    if (activeType === "Verified") {
      if (!card.verifiedAt) return false;
      return (Date.now() - new Date(card.verifiedAt).getTime()) < 60 * 24 * 60 * 60 * 1000;
    }
    if (activeType === "Stale") {
      if (!card.verifiedAt) return true; // no verifiedAt = treat as stale
      return (Date.now() - new Date(card.verifiedAt).getTime()) > 90 * 24 * 60 * 60 * 1000;
    }
    if (activeType === "Social") {
      return card.badge === "Social" || card.badge === "Discord" || card.badge === "Telegram";
    }
    if (activeType === "MeshCore Beacons") {
      return !!(  
        card.id?.startsWith("beacon-") ||
        card.subtitle?.toLowerCase().includes("meshcore beacon") ||
        card.description?.toLowerCase().includes("beacon")
      );
    }
    if (activeType === "CoreScope") {
      return !!(  
        card.id.startsWith("corescope-") ||
        (card.tag && card.tag.includes("analyzer.")) ||
        card.tag === "live.meshcore.ca" ||
        card.tag === "live.tennmesh.com" ||
        card.tag === "mcanalyzer.yellowcooln.cloud" ||
        card.title.toLowerCase().includes("corescope") ||
        card.subtitle?.toLowerCase().includes("corescope") ||
        card.description?.toLowerCase().includes("corescope")
      );
    }
    if (activeType === "PotatoMesh") {
      return !!(
        card.id === "potatomesh" ||
        card.tag?.includes("meshradionetworks.com") ||
        card.title?.toLowerCase().includes("potatomesh") ||
        card.subtitle?.toLowerCase().includes("potatomesh") ||
        card.description?.toLowerCase().includes("potatomesh")
      );
    }
    if (activeType === "MeshCore") {
      return !!(
        card.tag === "live.meshcore.ca" ||
        card.tag === "meshcore.ca" ||
        card.tag === "meshcore.net" ||
        card.title.toLowerCase().includes("meshcore") ||
        card.subtitle?.toLowerCase().includes("meshcore") ||
        card.description?.toLowerCase().includes("meshcore")
      );
    }
    if (activeType === "Meshtastic") {
      return !!(
        card.tag === "meshtastic.org" ||
        card.title.toLowerCase().includes("meshtastic") ||
        card.subtitle?.toLowerCase().includes("meshtastic") ||
        card.description?.toLowerCase().includes("meshtastic")
      );
    }
    return card.badge === activeType;
  }

  // Derived filtered arrays
  const filteredCore      = sortCards(coreServices.filter(c => matchesQuery(c, searchQuery) && matchesType(c)));
  const filteredCommunity = sortCards(communityServices.filter(c => matchesQuery(c, searchQuery) && matchesType(c)));
  const filteredResources = sortCards(resourceServices.filter(c => matchesQuery(c, searchQuery) && matchesType(c)));
  const filteredUSA       = sortCards(usaServices.filter(c => matchesQuery(c, searchQuery) && matchesType(c)));
  const filteredArticles  = sortCards(articleServices.filter(c => matchesQuery(c, searchQuery) && matchesType(c)));

  const totalVisible =
    filteredCore.length + filteredCommunity.length + filteredResources.length + filteredUSA.length + filteredArticles.length;
  const isFiltering = searchQuery.trim().length > 0 || activeType !== "All";

  // Protocol filter counts (across all service arrays, no query filter)
  const allCards = [...coreServices, ...communityServices, ...resourceServices, ...usaServices, ...articleServices];
  const meshcoreCount = allCards.filter(c =>
    c.tag === "live.meshcore.ca" || c.tag === "meshcore.ca" || c.tag === "meshcore.net" ||
    c.title?.toLowerCase().includes("meshcore") ||
    c.subtitle?.toLowerCase().includes("meshcore") ||
    c.description?.toLowerCase().includes("meshcore")
  ).length;
  const meshtasticCount = allCards.filter(c =>
    c.tag === "meshtastic.org" ||
    c.title?.toLowerCase().includes("meshtastic") ||
    c.subtitle?.toLowerCase().includes("meshtastic") ||
    c.description?.toLowerCase().includes("meshtastic")
  ).length;

  // Badge-based pill counts (static, no query filter)
  const now = Date.now();
  const pillCounts: Record<string, number> = {
    MeshMonitor:  allCards.filter(c => c.badge === "MeshMonitor").length,
    MeshView:     allCards.filter(c => c.badge === "MeshView").length,
    MeshInfo:     allCards.filter(c => c.badge === "MeshInfo").length,
    Community:    allCards.filter(c => c.badge === "Community").length,
    Firehose:     allCards.filter(c => c.badge === "Firehose").length,
    Chat:         allCards.filter(c => c.badge === "Chat").length,
    Map:          allCards.filter(c => c.badge === "Map").length,
    Dashboard:    allCards.filter(c => c.badge === "Dashboard" || c.id === "potatomesh").length,
    Bot:          allCards.filter(c => c.badge === "Bot").length,
    Tool:         allCards.filter(c => c.badge === "Tool").length,
    Software:     allCards.filter(c => c.badge === "Software").length,
    Wardriving:   allCards.filter(c => c.badge === "Wardriving").length,
    Relay:        allCards.filter(c => c.badge === "Relay").length,
    Directory:    allCards.filter(c => c.badge === "Directory").length,
    Article:      allCards.filter(c => c.badge === "Article").length,
    Social:       allCards.filter(c => c.badge === "Social" || c.badge === "Discord" || c.badge === "Telegram").length,
    Telegram:     allCards.filter(c => c.badge === "Telegram").length,
    Discord:      allCards.filter(c => c.badge === "Discord").length,
    "GTA+":       allCards.filter(c => c.tag === "cedarmesh.ca" || c.subtitle?.includes("Greater Toronto")).length,
    New:          allCards.filter(c => !!c.addedAt && (now - new Date(c.addedAt).getTime()) < 30 * 24 * 60 * 60 * 1000).length,
    Verified:     allCards.filter(c => !!c.verifiedAt && (now - new Date(c.verifiedAt).getTime()) < 60 * 24 * 60 * 60 * 1000).length,
    Stale:        allCards.filter(c => !c.verifiedAt || (now - new Date(c.verifiedAt).getTime()) > 90 * 24 * 60 * 60 * 1000).length,
    MeshCore:     meshcoreCount,
    Meshtastic:   meshtasticCount,
    "MeshCore Beacons": allCards.filter(c =>
      c.id?.startsWith("beacon-") ||
      c.subtitle?.toLowerCase().includes("meshcore beacon") ||
      c.description?.toLowerCase().includes("beacon")
    ).length,
    CoreScope:    allCards.filter(c =>
      c.id?.startsWith("corescope-") ||
      c.tag?.includes("analyzer.") ||
      c.tag === "live.meshcore.ca" ||
      c.tag === "live.tennmesh.com" ||
      c.tag === "mcanalyzer.yellowcooln.cloud" ||
      c.title?.toLowerCase().includes("corescope") ||
      c.subtitle?.toLowerCase().includes("corescope") ||
      c.description?.toLowerCase().includes("corescope")
    ).length,
    PotatoMesh:   allCards.filter(c =>
      c.id === "potatomesh" ||
      c.tag?.includes("meshradionetworks.com") ||
      c.title?.toLowerCase().includes("potatomesh") ||
      c.subtitle?.toLowerCase().includes("potatomesh") ||
      c.description?.toLowerCase().includes("potatomesh")
    ).length,
  };

  // "New this month" counts — cards added within the last 30 days
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const isNew = (card: ServiceCard) => !!card.addedAt && new Date(card.addedAt) >= thirtyDaysAgo;
  const newCanada    = coreServices.filter(isNew).length;
  const newCommunity = communityServices.filter(isNew).length;
  const newUSA          = usaServices.filter(isNew).length;
  const communityUSA    = usaServices.filter(c => c.badge === "Community").length;
  const newYorkUSA      = usaServices.filter(c => ["new-york-mesh", "nyme-sh", "cnymesh", "nyc-mesh-wifi"].includes(c.id)).length;
  const southeastUSA    = usaServices.filter(c => ["tennmesh", "tennmesh-corescope", "ncmesh", "georgia-mesh-community", "north-georgia-mesh", "north-georgia-mesh-chat"].includes(c.id)).length;
  const midAtlanticUSA  = usaServices.filter(c => ["cnjmesh", "forest-edge-nj", "ctmesh", "ctmesh-discord", "phillymesh", "philly-radio-discord", "discord-philly-pa", "delaware-mesh", "wpamesh", "western-pa-mesh"].includes(c.id)).length;
  const texasUSA        = usaServices.filter(c => ["ntxmesh", "austin-mesh", "central-texas-mesh-discord", "cypress-texas-mesh"].includes(c.id)).length;
  const firehoseUSA    = usaServices.filter(c => c.badge === 'Firehose').length;
  const chatUSA         = usaServices.filter(c => c.badge === 'Chat').length;
  const newArticles  = articleServices.filter(isNew).length;
  const chatCanada     = coreServices.filter(c => c.badge === 'Chat').length;
  const firehoseCanada = coreServices.filter(c => c.badge === 'Firehose').length;
  const mapCanada      = coreServices.filter(c => c.badge !== 'Chat' && c.badge !== 'Firehose').length;
  const potatoMeshCanada = coreServices.filter(c => c.id === 'potatomesh' || c.id === 'potatomesh-yyc').length;
  const albertaCanadaCards = coreServices.filter(c => ['alberta-meshcore', 'calgary-meshcore', 'edmonton-meshcore', 'yegmesh', 'waev-app', 'meshrank-net', 'corecomms-net', 'meshcore-canada-forums'].includes(c.id));
  const albertaMeshCanada = albertaCanadaCards.length;
  const dedicatedCanadaIds = new Set([...coreServices.filter(c => c.id === 'potatomesh' || c.id === 'potatomesh-yyc'), ...albertaCanadaCards].map(c => c.id));
  const firehoseGroupCanada = coreServices.filter(c => c.badge === 'Firehose' && !dedicatedCanadaIds.has(c.id)).length;
  const mapGroupCanada = coreServices.filter(c => c.badge !== 'Chat' && c.badge !== 'Firehose' && !dedicatedCanadaIds.has(c.id)).length;

  // Copy-link anchor state
  const [copiedAnchor, setCopiedAnchor] = useState<string | null>(null);
  function copyAnchor(hash: string) {
    navigator.clipboard.writeText(window.location.origin + window.location.pathname + hash);
    setCopiedAnchor(hash);
    setTimeout(() => setCopiedAnchor(null), 2000);
  }

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowBackToTop(y > 600);
      // Show the sticky section mini-nav once user scrolls past the hero (~500px)
      setShowSectionNav(y > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // IntersectionObserver: track which section is in view for the mini-nav highlight
  useEffect(() => {
    const sectionIds = ["services", "canada", "community", "resources", "usa"];
    const observers: IntersectionObserver[] = [];
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  // Press "/" anywhere to focus the search bar; Escape to clear + blur it
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/") {
        const tag = (e.target as HTMLElement).tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        e.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      } else if (e.key === "Escape") {
        if (document.activeElement === searchRef.current) {
          setSearchQuery("");
          setActiveType("All");
          searchRef.current?.blur();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* ── Sticky section mini-nav (appears after hero) ── */}
      <div
        className={`fixed top-16 left-0 right-0 z-40 transition-all duration-300 ${
          showSectionNav ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
        style={{ background: "oklch(0.10 0.008 265 / 0.75)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
      >
        <div className="container flex items-center justify-center gap-1.5 h-9 flex-wrap overflow-hidden">
          {([
            { label: "🇨🇦 Canada", href: "#canada",   id: "canada",   count: coreServices.length,      active: "text-blue-300 bg-blue-500/15 border border-blue-500/30",   hover: "hover:text-blue-300 hover:bg-blue-500/10" },
            { label: "Community", href: "#community", id: "community", count: communityServices.length,  active: "text-cyan-300 bg-cyan-500/15 border border-cyan-500/30",   hover: "hover:text-cyan-300 hover:bg-cyan-500/10" },
            { label: "Resources", href: "#resources", id: "resources", count: resourceServices.length,   active: "text-amber-300 bg-amber-500/15 border border-amber-500/30", hover: "hover:text-amber-300 hover:bg-amber-500/10" },
            { label: "🇺🇸 USA",    href: "#usa",       id: "usa",       count: usaServices.length,        active: "text-rose-300 bg-rose-500/15 border border-rose-500/30",   hover: "hover:text-rose-300 hover:bg-rose-500/10" },
            { label: "Articles", href: "#articles", id: "articles", count: articleServices.length,    active: "text-orange-300 bg-orange-500/15 border border-orange-500/30", hover: "hover:text-orange-300 hover:bg-orange-500/10" },
          ] as const).map(({ label, href, id, count, active, hover }) => (
            <a
              key={href}
              href={href}
              className={`mono-label text-xs uppercase tracking-widest px-3 py-1 rounded-lg transition-all duration-200 flex items-center gap-1.5 ${
                activeSection === id
                  ? active
                  : `text-white/35 ${hover}`
              }`}
            >
              {label}
              <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                activeSection === id ? "bg-white/15" : "bg-white/8 text-white/25"
              }`}>{count}</span>
            </a>
          ))}
          {/* Canada Core sub-group quick-jump links — only visible when Canada section is active */}
          {activeSection === "canada" && (
            <>
              <span className="text-white/15 text-xs select-none">|</span>
              <a href="#canada-firehose" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-blue-400/70 hover:text-blue-300 hover:bg-blue-500/10 flex items-center gap-1">
                Firehose
                {firehoseGroupCanada > 0 && <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-blue-500/25 border border-blue-500/40 text-blue-200 text-[8px] font-bold leading-none">{firehoseGroupCanada}</span>}
              </a>
              <a href="#canada-chat" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-cyan-400/70 hover:text-cyan-300 hover:bg-cyan-500/10 flex items-center gap-1">
                Chat
                {chatCanada > 0 && <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-cyan-500/25 border border-cyan-500/40 text-cyan-200 text-[8px] font-bold leading-none">{chatCanada}</span>}
              </a>
              <a href="#canada-maps" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-violet-400/70 hover:text-violet-300 hover:bg-violet-500/10 flex items-center gap-1">
                Maps
                {mapGroupCanada > 0 && <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-violet-500/25 border border-violet-500/40 text-violet-200 text-[8px] font-bold leading-none">{mapGroupCanada}</span>}
              </a>
              <a href="#canada-potatomesh" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-amber-400/70 hover:text-amber-300 hover:bg-amber-500/10 flex items-center gap-1">
                PotatoMesh
                {potatoMeshCanada > 0 && <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-amber-500/25 border border-amber-500/40 text-amber-200 text-[8px] font-bold leading-none">{potatoMeshCanada}</span>}
              </a>
              <a href="#canada-alberta" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-green-400/70 hover:text-green-300 hover:bg-green-500/10 flex items-center gap-1">
                Alberta
                {albertaMeshCanada > 0 && <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-green-500/25 border border-green-500/40 text-green-200 text-[8px] font-bold leading-none">{albertaMeshCanada}</span>}
              </a>
            </>
          )}
          {/* Community sub-group quick-jump links — only visible when Community section is active */}
          {activeSection === "community" && (
            <>
              <span className="text-white/15 text-xs select-none">|</span>
              <a href="#community-canadaverse" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-cyan-400/70 hover:text-cyan-300 hover:bg-cyan-500/10 flex items-center gap-1">
                Canadaverse
                <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-cyan-500/25 border border-cyan-500/40 text-cyan-200 text-[8px] font-bold leading-none">{communityServices.filter(c => ["yyc-custom-mesh","canadaverse-dashboard","canadaverse-meshinfo","canadaverse-node-map","canadaverse-wiki","canadaverse-links"].includes(c.id)).length}</span>
              </a>
              <a href="#community-regional" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-emerald-400/70 hover:text-emerald-300 hover:bg-emerald-500/10 flex items-center gap-1">
                Regional
                <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-emerald-500/25 border border-emerald-500/40 text-emerald-200 text-[8px] font-bold leading-none">{communityServices.filter(c => ["ottawa-mesh","meshmon-kw","cedarmesh","salish-mesh","vancouver-mesh","yeg-mesh","meshmapper-yow-community","interlink-radio-community"].includes(c.id)).length}</span>
              </a>
              <a href="#community-gta" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-blue-400/70 hover:text-blue-300 hover:bg-blue-500/10 flex items-center gap-1">
                GTA+
                <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-blue-500/25 border border-blue-500/40 text-blue-200 text-[8px] font-bold leading-none">{communityServices.filter(c => ["cedarmesh-discord","gta-meshcore-map","cedarmesh-battery-calc","cedarmesh-rf-calc","cedarmesh-blog"].includes(c.id)).length}</span>
              </a>
              <a href="#community-meshcore-ca" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-amber-400/70 hover:text-amber-300 hover:bg-amber-500/10 flex items-center gap-1">
                MeshCore CA
                <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-amber-500/25 border border-amber-500/40 text-amber-200 text-[8px] font-bold leading-none">{communityServices.filter(c => ["meshcore-ca-hub","corescope-home","corescope-live","corescope-map","corescope-channels","corescope-observers"].includes(c.id)).length}</span>
              </a>
              <a href="#community-extended" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-violet-400/70 hover:text-violet-300 hover:bg-violet-500/10 flex items-center gap-1">
                Extended
                <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-violet-500/25 border border-violet-500/40 text-violet-200 text-[8px] font-bold leading-none">{communityServices.filter(c => ["waterloo-meshview","waterloo-meshsense","canadaverse-adsb","canadaverse-meshmon","canadaverse-release-radar"].includes(c.id)).length}</span>
              </a>
              <a href="#community-krabs-lagoon" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-teal-400/70 hover:text-teal-300 hover:bg-teal-500/10 flex items-center gap-1">
                Krabs Lagoon
                <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-teal-500/25 border border-teal-500/40 text-teal-200 text-[8px] font-bold leading-none">{communityServices.filter(c => ["krabs-lagoon","krabs-lagoon-room"].includes(c.id)).length}</span>
              </a>
              <a href="#community-meshcore-beacon" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-indigo-400/70 hover:text-indigo-300 hover:bg-indigo-500/10 flex items-center gap-1">
                Beacon
                <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-indigo-500/25 border border-indigo-500/40 text-indigo-200 text-[8px] font-bold leading-none">{communityServices.filter(c => ["beacon-meshcore-ca", "beacon-canadaverse"].includes(c.id)).length}</span>
              </a>
              <a href="#community-yyc-corescope" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-rose-400/70 hover:text-rose-300 hover:bg-rose-500/10 flex items-center gap-1">
                YYC
                <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-rose-500/25 border border-rose-500/40 text-rose-200 text-[8px] font-bold leading-none">{communityServices.filter(c => ["corescope-yyc-live","corescope-yyc-map","corescope-yyc-observers","corescope-yyc-channels"].includes(c.id)).length}</span>
              </a>
              <a href="#community-corescope-canada" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-rose-400/70 hover:text-rose-300 hover:bg-rose-500/10 flex items-center gap-1">
                CoreScope CA
                <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-rose-500/25 border border-rose-500/40 text-rose-200 text-[8px] font-bold leading-none">{communityServices.filter(c => ["corescope-swbc","corescope-meshcore-ca-live","corescope-cartolive-canada"].includes(c.id)).length}</span>
              </a>
              <a href="#community-corescope-usa" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-rose-400/70 hover:text-rose-300 hover:bg-rose-500/10 flex items-center gap-1">
                CoreScope USA
                <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-rose-500/25 border border-rose-500/40 text-rose-200 text-[8px] font-bold leading-none">{communityServices.filter(c => ["corescope-sfbay","corescope-tennmesh","corescope-boston","corescope-cascadia","corescope-wcmesh","corescope-letsmesh","corescope-letsmesh-forum","corescope-nebraskamesh"].includes(c.id)).length}</span>
              </a>
              <a href="#community-social" className="mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 text-sky-400/70 hover:text-sky-300 hover:bg-sky-500/10 flex items-center gap-1">
                Social
                <span className="inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full bg-sky-500/25 border border-sky-500/40 text-sky-200 text-[8px] font-bold leading-none">{communityServices.filter(c => ["discord-yyc-meshcore","telegram-meshmonitoring-channel","telegram-meshmonitoring-group"].includes(c.id)).length}</span>
              </a>
            </>
          )}
          {/* Resources sub-group quick-jump links — only visible when Resources section is active */}
          {activeSection === "resources" && (
            <>
              <span className="text-white/15 text-xs select-none">|</span>
              {(() => {
                const NINJA_IDS_NAV     = new Set(["meshcore-ninja-firmwares", "meshcore-ninja-software"]);
                const MON_BADGES_NAV    = new Set(["Software", "MeshMonitor", "Dashboard", "Info"]);
                const BOT_BADGES_NAV    = new Set(["Bot"]);
                const PROTO_BADGES_NAV  = new Set(["Tool", "Relay", "Directory", "Firehose"]);
                const WARD_BADGES_NAV   = new Set(["Wardriving"]);
                const monCount  = resourceServices.filter(c => MON_BADGES_NAV.has(c.badge) && !NINJA_IDS_NAV.has(c.id)).length;
                const botCount  = resourceServices.filter(c => BOT_BADGES_NAV.has(c.badge) && !NINJA_IDS_NAV.has(c.id)).length;
                const proCount  = resourceServices.filter(c => PROTO_BADGES_NAV.has(c.badge) && !NINJA_IDS_NAV.has(c.id)).length;
                const wardCount = resourceServices.filter(c => WARD_BADGES_NAV.has(c.badge) && !NINJA_IDS_NAV.has(c.id)).length;
                const ninjaCount = resourceServices.filter(c => NINJA_IDS_NAV.has(c.id)).length;
                const otherCount = resourceServices.filter(c => !NINJA_IDS_NAV.has(c.id) && !MON_BADGES_NAV.has(c.badge) && !BOT_BADGES_NAV.has(c.badge) && !PROTO_BADGES_NAV.has(c.badge) && !WARD_BADGES_NAV.has(c.badge)).length;
                const links = [
                  { label: "Monitoring", href: "#resources-monitoring", count: monCount,   bg: "bg-amber-500/25",  border: "border-amber-500/40",  text: "text-amber-200",  color: "text-amber-400/70 hover:text-amber-300 hover:bg-amber-500/10" },
                  { label: "Bots",       href: "#resources-bots",       count: botCount,   bg: "bg-rose-500/25",   border: "border-rose-500/40",   text: "text-rose-200",   color: "text-rose-400/70 hover:text-rose-300 hover:bg-rose-500/10" },
                  { label: "Protocol",   href: "#resources-protocol",   count: proCount,   bg: "bg-violet-500/25", border: "border-violet-500/40", text: "text-violet-200", color: "text-violet-400/70 hover:text-violet-300 hover:bg-violet-500/10" },
                  { label: "Wardriving", href: "#resources-wardriving", count: wardCount,  bg: "bg-violet-500/25", border: "border-violet-500/40", text: "text-violet-200", color: "text-violet-400/70 hover:text-violet-300 hover:bg-violet-500/10" },
                  { label: "Ninja",      href: "#resources-ninja",      count: ninjaCount, bg: "bg-teal-500/25",   border: "border-teal-500/40",   text: "text-teal-200",   color: "text-teal-400/70 hover:text-teal-300 hover:bg-teal-500/10" },
                  { label: "Other",      href: "#resources-other",      count: otherCount, bg: "bg-amber-500/25",  border: "border-amber-500/40",  text: "text-amber-200",  color: "text-amber-400/70 hover:text-amber-300 hover:bg-amber-500/10" },
                ];
                return links.map(({ label, href, count, bg, border, text, color }) => (
                  <a key={href} href={href} className={`mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 ${color} flex items-center gap-1`}>
                    {label}
                    {count > 0 && <span className={`inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full ${bg} border ${border} ${text} text-[8px] font-bold leading-none`}>{count}</span>}
                  </a>
                ));
              })()}
            </>
          )}
          {/* USA sub-group quick-jump links — only visible when USA section is active */}
          {activeSection === "usa" && (
            <>
              <span className="text-white/15 text-xs select-none">|</span>
              {(() => {
                const nyIds  = ["new-york-mesh", "nyme-sh", "cnymesh", "nyc-mesh-wifi", "mesh-ny-chat"];
                const adjIds = ["buffalora-snydermesh", "discord-buffalo-ny", "upstatemesh", "discord-capital-region-ny", "discord-long-island-ny", "discord-rochester-ny", "kaatskills-mesh", "hudson-hams-discord", "discord-westchester-ny"];
                const maIds  = ["cnjmesh", "forest-edge-nj", "ctmesh", "ctmesh-discord", "phillymesh", "philly-radio-discord", "discord-philly-pa", "delaware-mesh", "wpamesh", "western-pa-mesh"];
                const neIds  = ["bostonmesh", "discord-ma-meshtastic", "rimesh", "vtmesh"];
                const pnwIds2 = ["oregon-mesh", "central-oregon-mesh", "washington-mesh"];
                const flIds  = ["south-florida-mesh", "tampa-bay-mesh", "are-you-meshing-with-us", "florida-mesh-discord", "florida-mesh-chat", "florida-mesh-firehose", "florida-mesh-map"];
                const seIds  = ["tennmesh", "tennmesh-corescope", "ncmesh", "georgia-mesh-community", "north-georgia-mesh", "north-georgia-mesh-chat"];
                const txIds  = ["ntxmesh", "austin-mesh", "central-texas-mesh-discord", "cypress-texas-mesh"];
                const nvIds  = ["lasmesh-community", "lasmesh-discord", "lasmesh-meshbot-dashboard", "lasmesh-nodes"];
                const nbIds  = ["nebraskamesh-community", "corescope-nebraskamesh"];
                const allGrp = new Set([...nyIds, ...adjIds, ...maIds, ...neIds, ...pnwIds2, ...flIds, ...seIds, ...txIds, ...nvIds, ...nbIds]);
                const cnt = (ids: string[]) => usaServices.filter(c => ids.includes(c.id)).length;
                const commCount = usaServices.filter(c => c.badge === "Community" && !allGrp.has(c.id)).length;
                const mvCount   = usaServices.filter(c => c.badge !== "MeshMonitor" && c.badge !== "MeshInfo" && c.badge !== "Community" && !allGrp.has(c.id)).length;
                const mmCount   = usaServices.filter(c => c.badge === "MeshMonitor").length;
                const miCount   = usaServices.filter(c => c.badge === "MeshInfo").length;
                const links = [
                  { label: "New York",     href: "#usa-new-york",     count: cnt(nyIds),   bg: "bg-violet-500/25", border: "border-violet-500/40", text: "text-violet-200", color: "text-violet-400/70 hover:text-violet-300 hover:bg-violet-500/10" },
                  { label: "Adjacent NY",  href: "#usa-adjacent-ny",  count: cnt(adjIds),  bg: "bg-indigo-500/25", border: "border-indigo-500/40", text: "text-indigo-200", color: "text-indigo-400/70 hover:text-indigo-300 hover:bg-indigo-500/10" },
                  { label: "Mid-Atlantic", href: "#usa-midatlantic",  count: cnt(maIds),   bg: "bg-sky-500/25",    border: "border-sky-500/40",    text: "text-sky-200",    color: "text-sky-400/70 hover:text-sky-300 hover:bg-sky-500/10" },
                  { label: "New England",  href: "#usa-new-england",  count: cnt(neIds),   bg: "bg-amber-500/25",  border: "border-amber-500/40",  text: "text-amber-200",  color: "text-amber-400/70 hover:text-amber-300 hover:bg-amber-500/10" },
                  { label: "PNW",          href: "#usa-pnw",          count: cnt(pnwIds2), bg: "bg-teal-500/25",   border: "border-teal-500/40",   text: "text-teal-200",   color: "text-teal-400/70 hover:text-teal-300 hover:bg-teal-500/10" },
                  { label: "Florida",      href: "#usa-florida",      count: cnt(flIds),   bg: "bg-rose-500/25",   border: "border-rose-500/40",   text: "text-rose-200",   color: "text-rose-400/70 hover:text-rose-300 hover:bg-rose-500/10" },
                  { label: "Southeast",    href: "#usa-southeast",    count: cnt(seIds),   bg: "bg-amber-500/25",  border: "border-amber-500/40",  text: "text-amber-200",  color: "text-amber-400/70 hover:text-amber-300 hover:bg-amber-500/10" },
                  { label: "Texas",        href: "#usa-texas",        count: cnt(txIds),   bg: "bg-orange-500/25", border: "border-orange-500/40", text: "text-orange-200", color: "text-orange-400/70 hover:text-orange-300 hover:bg-orange-500/10" },
                  { label: "Nevada",       href: "#usa-nevada",       count: cnt(nvIds),   bg: "bg-amber-500/25",  border: "border-amber-500/40",  text: "text-amber-200",  color: "text-amber-400/70 hover:text-amber-300 hover:bg-amber-500/10" },
                  { label: "Nebraska",     href: "#usa-nebraska",     count: cnt(nbIds),   bg: "bg-green-500/25",  border: "border-green-500/40",  text: "text-green-200",  color: "text-green-400/70 hover:text-green-300 hover:bg-green-500/10" },
                  { label: "Community",    href: "#usa-community",    count: commCount,    bg: "bg-green-500/25",  border: "border-green-500/40",  text: "text-green-200",  color: "text-green-400/70 hover:text-green-300 hover:bg-green-500/10" },
                  { label: "MeshView",     href: "#usa-meshview",     count: mvCount,      bg: "bg-sky-500/25",    border: "border-sky-500/40",    text: "text-sky-200",    color: "text-sky-400/70 hover:text-sky-300 hover:bg-sky-500/10" },
                  { label: "MeshMonitor",  href: "#usa-meshmonitor",  count: mmCount,      bg: "bg-rose-500/25",   border: "border-rose-500/40",   text: "text-rose-200",   color: "text-rose-400/70 hover:text-rose-300 hover:bg-rose-500/10" },
                  { label: "MeshInfo",     href: "#usa-meshinfo",     count: miCount,      bg: "bg-emerald-500/25",border: "border-emerald-500/40",text: "text-emerald-200",color: "text-emerald-400/70 hover:text-emerald-300 hover:bg-emerald-500/10" },
                ];
                return links.map(({ label, href, count, bg, border, text, color }) => (
                  <a key={href} href={href} className={`mono-label text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md transition-all duration-200 ${color} flex items-center gap-1`}>
                    {label}
                    {count > 0 && <span className={`inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full ${bg} border ${border} ${text} text-[8px] font-bold leading-none`}>{count}</span>}
                  </a>
                ));
              })()}
            </>
          )}
        </div>
      </div>

      {/* ── Header ── */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/6" style={{ background: "oklch(0.11 0.008 265 / 0.85)", backdropFilter: "blur(16px)" }}>
        <div className="container flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-3 group" aria-label="MeshMonitoring.com — back to top">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663459784497/HNPJdRREoZxPBHo4cuB8dc/meshmonitoring-logo_2abe0e44.png"
              alt="MeshMonitoring.com logo"
              className="w-9 h-9 rounded-full object-cover ring-1 ring-white/10 group-hover:ring-blue-400/40 transition-all duration-200"
            />
            <div>
              <span className="text-sm font-700 text-white group-hover:text-blue-100 transition-colors duration-200" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}>
                Mesh<span className="text-blue-400">Monitoring</span>
              </span>
              <span className="mono-label text-white/30 block leading-none">.com</span>
            </div>
          </a>
          {/* Section nav — hidden on mobile, visible md+ */}
          <nav className="hidden md:flex items-center gap-1">
            <a href="#services" className="mono-label text-white/40 hover:text-white/80 text-xs uppercase tracking-widest px-3 py-1.5 rounded-lg hover:bg-white/6 transition-all duration-200">Serv              {newCanada > 0 && <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[9px] font-bold leading-none">{newCanada}</span>}
              <img src="https://flagcdn.com/16x12/ca.png" srcSet="https://flagcdn.com/32x24/ca.png 2x" width="16" height="12" alt="Canada" className="inline-block rounded-sm" />Canada
              <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-white/10 border border-white/15 text-white/50 text-[9px] font-bold leading-none" title="Total Canada Core services">{coreServices.length}</span>
              {firehoseCanada > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-[9px] font-bold leading-none" title="Firehose feed cards">Firehose {firehoseCanada}</span>}
              {chatCanada > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-[9px] font-bold leading-none" title="Chat stream cards">Chat {chatCanada}</span>}
              {potatoMeshCanada > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[9px] font-bold leading-none" title="PotatoMesh cards">PotatoMesh {potatoMeshCanada}</span>}
              {albertaMeshCanada > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-green-500/20 border border-green-500/30 text-green-300 text-[9px] font-bold leading-none" title="Alberta MeshCore cards">Alberta {albertaMeshCanada}</span>}
              {newCanada > 0 && <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[9px] font-bold leading-none">{newCanada}</span>}       </a>
            <a href="#community" className="mono-label text-white/40 hover:text-cyan-300 text-xs uppercase tracking-widest px-3 py-1.5 rounded-lg hover:bg-cyan-500/10 transition-all duration-200 flex items-center gap-1.5">
              Community
              <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-white/8 text-white/40 text-[9px] font-bold leading-none">{communityServices.length}</span>
              <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-[9px] font-bold leading-none" title="GTA+ CedarMesh entries">GTA+ {communityServices.filter(c => c.tag === 'cedarmesh.ca').length}</span>
              {newCommunity > 0 && <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[9px] font-bold leading-none">{newCommunity}</span>}
            </a>
            <a href="#resources" className="mono-label text-white/40 hover:text-white/80 text-xs uppercase tracking-widest px-3 py-1.5 rounded-lg hover:bg-white/6 transition-all duration-200">Resources</a>
            <a href="#articles" className="mono-label text-orange-400/70 hover:text-orange-300 text-xs uppercase tracking-widest px-3 py-1.5 rounded-lg hover:bg-orange-500/10 transition-all duration-200 flex items-center gap-1.5">
              Articles
              <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-white/8 text-white/40 text-[9px] font-bold leading-none">{articleServices.length}</span>
              {newArticles > 0 && <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[9px] font-bold leading-none">{newArticles}</span>}
            </a>
            <a href="#usa" className="mono-label text-rose-400/70 hover:text-rose-300 text-xs uppercase tracking-widest px-3 py-1.5 rounded-lg hover:bg-rose-500/10 transition-all duration-200 flex items-center gap-1.5">
              <img src="https://flagcdn.com/16x12/us.png" srcSet="https://flagcdn.com/32x24/us.png 2x" width="16" height="12" alt="USA" className="inline-block rounded-sm" />USA
              <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-white/10 border border-white/15 text-white/50 text-[9px] font-bold leading-none" title="Total USA services">{usaServices.length}</span>
              {firehoseUSA > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-[9px] font-bold leading-none" title="Firehose feed cards">Firehose {firehoseUSA}</span>}
              {chatUSA > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-[9px] font-bold leading-none" title="Chat stream cards">Chat {chatUSA}</span>}
              {southeastUSA > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[9px] font-bold leading-none" title="Southeast USA cards (TN/NC/GA)">SE {southeastUSA}</span>}
              {texasUSA > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-300 text-[9px] font-bold leading-none" title="Texas cards">TX {texasUSA}</span>}
              {communityUSA > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-green-500/20 border border-green-500/30 text-green-300 text-[9px] font-bold leading-none" title="Community hub cards">Community {communityUSA}</span>}
              {newUSA > 0 && <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[9px] font-bold leading-none">{newUSA}</span>}
            </a>
            <a
              href="https://relay.meshnard.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="Web-based Meshtastic relay by meshnard — connect to your local mesh from any browser"
              className="mono-label text-teal-400/70 hover:text-teal-300 text-xs uppercase tracking-widest px-3 py-1.5 rounded-lg hover:bg-teal-500/10 transition-all duration-200 flex items-center gap-1"
            >
              Mesh Web Relay
              <svg className="w-3 h-3 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
            </a>
          </nav>

          {/* Hamburger — visible on mobile only */}
          <button
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg text-white/50 hover:text-white/90 hover:bg-white/8 transition-all duration-200"
            onClick={() => setMobileMenuOpen(o => !o)}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
            )}
          </button>

          <div className="flex items-center gap-4">
            <a
              href="https://t.me/meshmonitoring"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-[#229ED9] transition-colors duration-200"
              title="Mesh Monitoring Telegram Channel — Monitoring the Canadian & USA Mesh Networks"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>
            <a
              href="https://t.me/meshmonitoringgroup"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-[#229ED9] transition-colors duration-200"
              title="Mesh Monitoring Telegram Group — Monitoring the Canadian & USA Mesh Networks"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
              </svg>
            </a>
            <a
              href="https://t.me/+3XvTwby0GW1jYTU5"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-[#229ED9] transition-colors duration-200"
              title="Mesh Networks on Telegram"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>
            <a
              href="https://discord.gg/CznDhsRWnJ"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-[#5865F2] transition-colors duration-200"
              title="Join YYC MeshCore Network - Discord Channel"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.032.054a19.9 19.9 0 0 0 5.993 3.03.077.077 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
            </a>
            <a
              href="https://github.com/wykweb/meshmonitoring"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-white/80 transition-colors duration-200"
              title="View on GitHub"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="mono-label text-emerald-400 text-xs hidden sm:inline">All systems operational</span>
            </div>
          </div>
        </div>

        {/* Mobile nav drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/8 px-4 py-3 flex flex-col gap-1" style={{ background: "oklch(0.11 0.008 265 / 0.97)" }}>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="mono-label text-white/60 hover:text-white text-xs uppercase tracking-widest px-3 py-2.5 rounded-lg hover:bg-white/8 transition-all duration-200">Services</a>
            <a href="#canada" onClick={() => setMobileMenuOpen(false)} className="mono-label text-blue-400/80 hover:text-blue-300 text-xs uppercase tracking-widest px-3 py-2.5 rounded-lg hover:bg-blue-500/10 transition-all duration-200 flex items-center gap-1.5">
              <img src="https://flagcdn.com/16x12/ca.png" srcSet="https://flagcdn.com/32x24/ca.png 2x" width="16" height="12" alt="Canada" className="inline-block rounded-sm" />Canada
              <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-white/10 border border-white/15 text-white/50 text-[9px] font-bold leading-none" title="Total Canada Core services">{coreServices.length}</span>
              {firehoseCanada > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-[9px] font-bold leading-none" title="Firehose feed cards">Firehose {firehoseCanada}</span>}
              {chatCanada > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-[9px] font-bold leading-none" title="Chat stream cards">Chat {chatCanada}</span>}
              {potatoMeshCanada > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[9px] font-bold leading-none" title="PotatoMesh cards">PotatoMesh {potatoMeshCanada}</span>}
              {albertaMeshCanada > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-green-500/20 border border-green-500/30 text-green-300 text-[9px] font-bold leading-none" title="Alberta MeshCore cards">Alberta {albertaMeshCanada}</span>}
              {newCanada > 0 && <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[9px] font-bold leading-none">{newCanada}</span>}
            </a>
            <a href="#community" onClick={() => setMobileMenuOpen(false)} className="mono-label text-white/60 hover:text-cyan-300 text-xs uppercase tracking-widest px-3 py-2.5 rounded-lg hover:bg-cyan-500/10 transition-all duration-200 flex items-center gap-1.5">
              Community
              <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-white/8 text-white/40 text-[9px] font-bold leading-none">{communityServices.length}</span>
              <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-[9px] font-bold leading-none" title="GTA+ CedarMesh entries">GTA+ {communityServices.filter(c => c.tag === 'cedarmesh.ca').length}</span>
              {newCommunity > 0 && <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[9px] font-bold leading-none">{newCommunity}</span>}
            </a>
            <a href="#resources" onClick={() => setMobileMenuOpen(false)} className="mono-label text-white/60 hover:text-white text-xs uppercase tracking-widest px-3 py-2.5 rounded-lg hover:bg-white/8 transition-all duration-200">Resources</a>
            <a href="#articles" onClick={() => setMobileMenuOpen(false)} className="mono-label text-orange-400/80 hover:text-orange-300 text-xs uppercase tracking-widest px-3 py-2.5 rounded-lg hover:bg-orange-500/10 transition-all duration-200 flex items-center gap-1.5">
              Articles
              <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-white/8 text-white/40 text-[9px] font-bold leading-none">{articleServices.length}</span>
              {newArticles > 0 && <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[9px] font-bold leading-none">{newArticles}</span>}
            </a>
            <a href="#usa" onClick={() => setMobileMenuOpen(false)} className="mono-label text-rose-400/80 hover:text-rose-300 text-xs uppercase tracking-widest px-3 py-2.5 rounded-lg hover:bg-rose-500/10 transition-all duration-200 flex items-center gap-1.5">
              <img src="https://flagcdn.com/16x12/us.png" srcSet="https://flagcdn.com/32x24/us.png 2x" width="16" height="12" alt="USA" className="inline-block rounded-sm" />USA
              <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-white/10 border border-white/15 text-white/50 text-[9px] font-bold leading-none" title="Total USA services">{usaServices.length}</span>
              {firehoseUSA > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-[9px] font-bold leading-none" title="Firehose feed cards">Firehose {firehoseUSA}</span>}
              {chatUSA > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-[9px] font-bold leading-none" title="Chat stream cards">Chat {chatUSA}</span>}
              {newYorkUSA > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-violet-500/20 border border-violet-500/30 text-violet-300 text-[9px] font-bold leading-none" title="New York network cards">NY {newYorkUSA}</span>}
              {southeastUSA > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[9px] font-bold leading-none" title="Southeast USA cards (TN/NC/GA)">SE {southeastUSA}</span>}
              {texasUSA > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-300 text-[9px] font-bold leading-none" title="Texas cards">TX {texasUSA}</span>}
              {communityUSA > 0 && <span className="inline-flex items-center gap-0.5 h-4 px-1.5 rounded-full bg-green-500/20 border border-green-500/30 text-green-300 text-[9px] font-bold leading-none" title="Community hub cards">Community {communityUSA}</span>}
              {newUSA > 0 && <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[9px] font-bold leading-none">{newUSA}</span>}
            </a>
            <a href="https://relay.meshnard.com/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mono-label text-teal-400/80 hover:text-teal-300 text-xs uppercase tracking-widest px-3 py-2.5 rounded-lg hover:bg-teal-500/10 transition-all duration-200 flex items-center gap-1.5"
            >
              Mesh Web Relay
              <svg className="w-3 h-3 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
            </a>
            <div className="h-px bg-white/6 my-1" />
            <a
              href="https://discord.gg/CznDhsRWnJ"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mono-label text-white/60 hover:text-[#5865F2] text-xs uppercase tracking-widest px-3 py-2.5 rounded-lg hover:bg-white/8 transition-all duration-200 flex items-center gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.032.054a19.9 19.9 0 0 0 5.993 3.03.077.077 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
              Join YYC MeshCore Discord
            </a>
            <a
              href="https://t.me/meshmonitoring"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mono-label text-white/60 hover:text-[#229ED9] text-xs uppercase tracking-widest px-3 py-2.5 rounded-lg hover:bg-white/8 transition-all duration-200 flex items-center gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
              Mesh Monitoring Channel
            </a>
            <a
              href="https://t.me/meshmonitoringgroup"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mono-label text-white/60 hover:text-[#229ED9] text-xs uppercase tracking-widest px-3 py-2.5 rounded-lg hover:bg-white/8 transition-all duration-200 flex items-center gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
              Mesh Monitoring Group
            </a>
            <a
              href="https://t.me/+3XvTwby0GW1jYTU5"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mono-label text-white/60 hover:text-[#229ED9] text-xs uppercase tracking-widest px-3 py-2.5 rounded-lg hover:bg-white/8 transition-all duration-200 flex items-center gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
              Mesh Networks on Telegram
            </a>
          </div>
        )}
      </header>

      <main id="main-content">
      <noscript>
        <nav aria-label="Directory sections" className="container pt-20 flex flex-wrap justify-center gap-4 text-sm text-sky-300">
          <a href="#canada">Canada</a>
          <a href="#community">Community</a>
          <a href="#resources">Resources</a>
          <a href="#usa">USA</a>
          <a href="#articles">Articles</a>
        </nav>
      </noscript>
      {/* ── Hero ── */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center pt-16 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_BG})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        <div className="absolute inset-0 dot-grid opacity-30" />
        <MeshCanvas />

        <div className="relative z-10 container text-center px-4 py-20">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/25 bg-blue-500/10 mb-8 opacity-0 animate-fade-up animation-delay-100">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-400"></span>
            </span>
            <span className="mono-label text-blue-300 text-xs">Community Mesh Network Monitoring</span>
          </div>

          {/* Headline */}
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-800 text-white leading-tight tracking-tight mb-6 opacity-0 animate-fade-up animation-delay-200"
            style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800 }}
          >
            Monitoring the Canadian &amp; USA{" "}
             <span className="gradient-text">Mesh Networks</span>
          </h1>

          {/* Hero logo */}
          <div className="flex justify-center mb-6 opacity-0 animate-fade-up animation-delay-250">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663459784497/HNPJdRREoZxPBHo4cuB8dc/meshmonitoring-logo_2abe0e44.png"
              alt="MeshMonitoring.com — Bearspaw Den"
              width="176"
              height="176"
              fetchPriority="high"
              decoding="async"
              className="w-36 h-36 sm:w-44 sm:h-44 rounded-full object-cover ring-2 ring-green-500/30 shadow-[0_0_48px_rgba(34,197,94,0.15)]"
            />
          </div>

          {/* USA Mesh Lagoon below the logo, above the description */}
          <div className="w-full mb-10">
            <AlbertaMeshBanner
              id="usa-mesh"
              title="USA Mesh Lagoon - AlbertaMesh.ca"
              initialHeight={261}
            />
          </div>

          {/* Sub */}
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed mb-10 opacity-0 animate-fade-up animation-delay-300">
            Real-time firehose feeds, interactive maps, and network analyzers for the{" "}
             <span className="text-white/80">YYC</span>,{" "}
             <span className="text-white/80">Canada</span>, and{" "}
             <span className="text-white/80">USA</span> Meshtastic &amp; Meshcore mesh communities.
          </p>

          {/* Live AlbertaMesh banners */}
          <div className="w-full mb-10 flex flex-col gap-6">
            <AlbertaMeshBanner />
            <AlbertaMeshBanner
              id="lagoon-chat"
              title="MeshMonitoring.com Lagoon Chat Rooms - AlbertaMesh.ca"
              initialHeight={351}
            />
            <AlbertaMeshBanner
              id="potato"
              title="Potato Mesh YYC - AlbertaMesh.ca"
              initialHeight={197}
            />
          </div>

          {/* CTAs — now three buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 opacity-0 animate-fade-up animation-delay-400">
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-400 text-white font-600 text-sm transition-all duration-200 hover:shadow-[0_0_24px_rgba(59,130,246,0.4)] hover:-translate-y-0.5"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}
            >
              Explore Services
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </a>
            <a
              href="https://potato.meshradionetworks.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-amber-500/30 hover:border-amber-400/60 bg-amber-500/8 hover:bg-amber-500/15 text-amber-300 hover:text-amber-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(245,158,11,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <path d="M14 17.5h7M17.5 14v7" />
              </svg>
              PotatoMesh
            </a>
            <a
              href="#canada-potatomesh"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-amber-400/30 hover:border-amber-300/60 bg-amber-400/8 hover:bg-amber-400/15 text-amber-200 hover:text-amber-100 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(245,158,11,0.15)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              PotatoMesh Canada
            </a>
            <a
              href="https://albertamesh.ca/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-green-500/30 hover:border-green-400/60 bg-green-500/8 hover:bg-green-500/15 text-green-300 hover:text-green-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(34,197,94,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
              MeshCore Alberta
            </a>
            <a
              href="https://waev.app/#/live-map/@51.08967,-114.04690,9.23z"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-violet-500/30 hover:border-violet-400/60 bg-violet-500/8 hover:bg-violet-500/15 text-violet-300 hover:text-violet-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(139,92,246,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
              </svg>
              WAEV.app
            </a>
            <a
              href="https://www.meshrank.net/?channel=chat"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-violet-400/30 hover:border-violet-300/60 bg-violet-400/8 hover:bg-violet-400/15 text-violet-200 hover:text-violet-100 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(167,139,250,0.15)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
              MeshRank.net
            </a>
            <a
              href="https://forum.meshcore.ca/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-green-400/30 hover:border-green-300/60 bg-green-400/8 hover:bg-green-400/15 text-green-200 hover:text-green-100 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(74,222,128,0.15)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              MeshCore Forums
            </a>
            <a
              href="https://meshtastic.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 hover:border-white/30 text-white/70 hover:text-white font-500 text-sm transition-all duration-200"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              About Meshtastic
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://meshcore.co.uk/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-cyan-500/30 hover:border-cyan-400/60 bg-cyan-500/8 hover:bg-cyan-500/15 text-cyan-300 hover:text-cyan-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(6,182,212,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              About MeshCore.co.uk
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://meshcore.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-cyan-500/30 hover:border-cyan-400/60 bg-cyan-500/8 hover:bg-cyan-500/15 text-cyan-300 hover:text-cyan-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(6,182,212,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              About MeshCore.io
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://blog.meshcore.io/2026/04/23/the-split"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-amber-500/30 hover:border-amber-400/60 bg-amber-500/8 hover:bg-amber-500/15 text-amber-300 hover:text-amber-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(245,158,11,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              MeshCore.io — Why The Split?
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://canadaverse.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-red-500/30 hover:border-red-400/60 bg-red-500/8 hover:bg-red-500/15 text-red-300 hover:text-red-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(239,68,68,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              Canadaverse MeshCore Canada
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://wiki.mt.gt/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-teal-500/30 hover:border-teal-400/60 bg-teal-500/8 hover:bg-teal-500/15 text-teal-300 hover:text-teal-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(20,184,166,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              Canadaverse Mesh Wiki MeshTastic
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://meshmapper.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-violet-500/30 hover:border-violet-400/60 bg-violet-500/8 hover:bg-violet-500/15 text-violet-300 hover:text-violet-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(139,92,246,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              MeshMapper
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://analyzer.letsmesh.net/channels"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-green-500/30 hover:border-green-400/60 bg-green-500/8 hover:bg-green-500/15 text-green-300 hover:text-green-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(34,197,94,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              MeshCore Analyzer
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://meshcore.ca/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-orange-500/30 hover:border-orange-400/60 bg-orange-500/8 hover:bg-orange-500/15 text-orange-300 hover:text-orange-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(249,115,22,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              MeshCore Canada
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://live.meshcore.ca/#/home"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-sky-500/30 hover:border-sky-400/60 bg-sky-500/8 hover:bg-sky-500/15 text-sky-300 hover:text-sky-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(14,165,233,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              CoreScope Meshcore Canada
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://live.meshcore.ca/#/live"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-sky-500/30 hover:border-sky-400/60 bg-sky-500/8 hover:bg-sky-500/15 text-sky-300 hover:text-sky-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(14,165,233,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              CoreScope Mesh LIVE
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://live.meshcore.ca/#/map"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-sky-500/30 hover:border-sky-400/60 bg-sky-500/8 hover:bg-sky-500/15 text-sky-300 hover:text-sky-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(14,165,233,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              CoreScope Map
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://live.meshcore.ca/#/channels"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-sky-500/30 hover:border-sky-400/60 bg-sky-500/8 hover:bg-sky-500/15 text-sky-300 hover:text-sky-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(14,165,233,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              CoreScope Channels
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://live.meshcore.ca/#/observers"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-sky-500/30 hover:border-sky-400/60 bg-sky-500/8 hover:bg-sky-500/15 text-sky-300 hover:text-sky-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(14,165,233,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              CoreScope Observers
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://carto.canadaverse.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-emerald-500/30 hover:border-emerald-400/60 bg-emerald-500/8 hover:bg-emerald-500/15 text-emerald-300 hover:text-emerald-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(16,185,129,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              CartoLive — MeshCore Canada
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://canadaverse.org/krab/lagoon/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-teal-500/30 hover:border-teal-400/60 bg-teal-500/8 hover:bg-teal-500/15 text-teal-300 hover:text-teal-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(20,184,166,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              Krabs Lagoon
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://eastme.sh/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-blue-500/30 hover:border-blue-400/60 bg-blue-500/8 hover:bg-blue-500/15 text-blue-300 hover:text-blue-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(59,130,246,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              EastMeSH
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="https://corecomms.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-indigo-500/30 hover:border-indigo-400/60 bg-indigo-500/8 hover:bg-indigo-500/15 text-indigo-300 hover:text-indigo-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(99,102,241,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              CoreComms
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
            <a
              href="#community-meshcore-beacon"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-indigo-400/30 hover:border-indigo-300/60 bg-indigo-400/8 hover:bg-indigo-400/15 text-indigo-200 hover:text-indigo-100 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(129,140,248,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
              </svg>
              MeshCore Beacon
            </a>
            <a
              href="#community-yyc-corescope"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-rose-500/30 hover:border-rose-400/60 bg-rose-500/8 hover:bg-rose-500/15 text-rose-300 hover:text-rose-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(244,63,94,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
              YYC CoreScope
            </a>
            <a
              href="#community-corescope-canada"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-rose-500/30 hover:border-rose-400/60 bg-rose-500/8 hover:bg-rose-500/15 text-rose-300 hover:text-rose-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(244,63,94,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12h4l3-9 4 18 3-9h4" />
              </svg>
              CoreScope Analyzers
            </a>
            <a
              href="#community-corescope-usa"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-rose-500/30 hover:border-rose-400/60 bg-rose-500/8 hover:bg-rose-500/15 text-rose-300 hover:text-rose-200 font-500 text-sm transition-all duration-200 hover:shadow-[0_0_18px_rgba(244,63,94,0.2)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12h4l3-9 4 18 3-9h4" />
                <circle cx="22" cy="12" r="1" fill="currentColor" stroke="none" />
              </svg>
              CoreScope USA
            </a>
          </div>

          <StatsBar />
        </div>
      </section>

      {/* ── Search Bar ── */}
      <div className="js-only sticky top-16 z-40 border-b border-white/6" style={{ background: "oklch(0.10 0.008 265 / 0.92)", backdropFilter: "blur(16px)" }}>
        <div className="container py-3">
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-xl">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none"
                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setFilterKey(k => k + 1); }}
                placeholder='Filter by name, region, type... press "/" to focus'
                className="w-full pl-9 pr-9 py-2 rounded-xl text-sm text-white/80 placeholder-white/25 bg-white/5 border border-white/10 focus:border-blue-500/40 focus:bg-white/8 focus:outline-none transition-all duration-200"
                style={{ fontFamily: "'Fira Code', monospace" }}
                aria-label="Filter services"
              />
              {isFiltering && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center rounded-full text-white/30 hover:text-white/70 hover:bg-white/10 transition-all duration-150"
                  aria-label="Clear filter"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
            {isFiltering ? (
              <span className="mono-label text-white/30 text-xs whitespace-nowrap">
                {totalVisible} result{totalVisible !== 1 ? "s" : ""}
              </span>
            ) : (
              <span className="hidden sm:flex items-center gap-1 mono-label text-white/20 text-xs whitespace-nowrap select-none" title="Press / to focus search, Escape to clear">
                <kbd className="px-1.5 py-0.5 rounded border border-white/12 bg-white/5 text-white/30 text-[10px] font-mono">/</kbd>
                <span>to search</span>
                <span className="text-white/12 mx-0.5">&middot;</span>
                <kbd className="px-1.5 py-0.5 rounded border border-white/12 bg-white/5 text-white/30 text-[10px] font-mono">Esc</kbd>
                <span>to clear</span>
              </span>
            )}
          </div>
          {/* Type filter pills + sort dropdown */}
          <div className="flex items-center gap-2 mt-2.5 flex-wrap">
            {/* Sort dropdown */}
            <div className="relative">
              <select
                value={sortOrder}
                onChange={e => setSortOrder(e.target.value as "newest" | "oldest" | "az")}
                className="mono-label text-xs px-3 py-1 rounded-full border border-white/10 bg-white/4 text-white/40 hover:text-white/60 hover:bg-white/8 hover:border-white/20 transition-all duration-150 cursor-pointer appearance-none pr-6"
                title="Sort order"
              >
                <option value="newest">↓ Newest</option>
                <option value="oldest">↑ Oldest</option>
                <option value="az">A–Z</option>
              </select>
              <svg className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-2.5 h-2.5 text-white/25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
            <div className="w-px h-4 bg-white/10" />
            {TYPE_PILLS.map((pill) => (
              <button
                key={pill}
                type="button"
                onClick={() => { setActiveType(pill); setFilterKey(k => k + 1); }}
                className={`mono-label text-xs px-3 py-1 rounded-full border transition-all duration-150 flex items-center gap-1.5 ${
                  activeType === pill
                    ? pill === "MeshMonitor"
                      ? "border-rose-500/60 bg-rose-500/15 text-rose-300"
                      : pill === "MeshCore"
                        ? "border-orange-500/60 bg-orange-500/15 text-orange-300"
                        : pill === "Meshtastic"
                          ? "border-teal-500/60 bg-teal-500/15 text-teal-300"
                          : pill === "Firehose"
                            ? "border-sky-500/60 bg-sky-500/15 text-sky-300"
                            : pill === "Chat"
                              ? "border-cyan-500/60 bg-cyan-500/15 text-cyan-300"
                              : pill === "Map"
                                ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                                : pill === "Dashboard"
                                  ? "border-amber-500/60 bg-amber-500/15 text-amber-300"
                                  : pill === "MeshView"
                                    ? "border-violet-500/60 bg-violet-500/15 text-violet-300"
                                    : pill === "MeshInfo"
                                      ? "border-indigo-500/60 bg-indigo-500/15 text-indigo-300"
                                      : pill === "PotatoMesh"
                                        ? "border-amber-400/60 bg-amber-400/15 text-amber-200"
                                        : "border-blue-500/60 bg-blue-500/15 text-blue-300"
                    : "border-white/10 bg-white/4 text-white/35 hover:text-white/60 hover:bg-white/8 hover:border-white/20"
                }`}
              >
                {pill}
                {pill !== "All" && pillCounts[pill] !== undefined && pillCounts[pill] > 0 && (
                  <span className={`inline-flex items-center justify-center h-3.5 min-w-3.5 px-1 rounded-full text-[9px] font-bold leading-none ${
                    activeType === pill ? "bg-white/20 text-white/90" : "bg-white/8 text-white/35"
                  }`}>{pillCounts[pill]}</span>
                )}
              </button>
            ))}
            {(activeType !== "All" || searchQuery.trim().length > 0) && (
              <button
                type="button"
                onClick={() => { setActiveType("All"); setSearchQuery(""); setFilterKey(k => k + 1); }}
                className="mono-label text-xs px-3 py-1 rounded-full border border-red-500/40 bg-red-500/10 text-red-400/80 hover:bg-red-500/20 hover:border-red-500/60 hover:text-red-300 transition-all duration-150 flex items-center gap-1.5"
                title="Clear all filters and search"
              >
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Core Services ── */}
      {(!isFiltering || filteredCore.length > 0) && (
      <section id="services" className="py-20 relative">
        <div className="container">
          <div className="w-full mb-10">
            <AlbertaMeshBanner
              id="canada-mesh"
              title="Canada Mesh Lagoon - AlbertaMesh.ca"
              initialHeight={263}
            />
          </div>
          <div className="mb-10 text-center">
            <p className="mono-label text-blue-400 uppercase tracking-widest text-xs mb-3">
              Core Services
            </p>
            <h2
              id="canada"
              className="text-3xl sm:text-4xl font-700 text-white scroll-mt-28 inline-flex items-center gap-3 justify-center"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}
            >
              <img src="https://flagcdn.com/20x15/ca.png" srcSet="https://flagcdn.com/40x30/ca.png 2x" width="20" height="15" alt="Canada" className="inline-block rounded-sm mr-1" /> <img src="https://flagcdn.com/20x15/us.png" srcSet="https://flagcdn.com/40x30/us.png 2x" width="20" height="15" alt="USA" className="inline-block rounded-sm mr-1" /> YYC, Canada &amp; USA Mesh Monitoring
              <button
                onClick={() => copyAnchor('#canada')}
                title="Copy link to this section"
                className="opacity-0 group-hover:opacity-100 hover:opacity-100 focus:opacity-100 inline-flex items-center justify-center w-7 h-7 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-white/30 hover:text-white/70 transition-all duration-200 flex-shrink-0"
                aria-label="Copy link to Canada section"
              >
                {copiedAnchor === '#canada' ? (
                  <svg className="w-3.5 h-3.5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                ) : (
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>
                )}
              </button>
            </h2>
            <p className="text-white/50 mt-3 max-w-xl mx-auto text-sm leading-relaxed">
              Live firehose feeds, mesh maps, and analyzers for Calgary (YYC), Canadaverse Canadian National &amp; USA Meshtastic &amp; Meshcore Networks.
            </p>
          </div>

{(() => {
            const potatoCards   = filteredCore.filter(c => c.id === 'potatomesh' || c.id === 'potatomesh-yyc');
            const albertaCards  = filteredCore.filter(c => ['alberta-meshcore', 'calgary-meshcore', 'edmonton-meshcore', 'yegmesh', 'waev-app', 'meshrank-net', 'corecomms-net', 'meshcore-canada-forums'].includes(c.id));
            const dedicatedIds  = new Set([...potatoCards, ...albertaCards].map(c => c.id));
            const remainingCore = filteredCore.filter(c => !dedicatedIds.has(c.id));
            const firehoseCards = remainingCore.filter(c => c.badge === 'Firehose');
            const chatCards     = remainingCore.filter(c => c.badge === 'Chat');
            const mapCards      = remainingCore.filter(c => c.badge !== 'Firehose' && c.badge !== 'Chat');

            const CaSubGroup = ({ label, color, cards, startIdx, href, anchorId }: { label: string; color: string; cards: typeof filteredCore; startIdx: number; href?: string; anchorId?: string }) => {
              if (cards.length === 0) return null;
              const colorMap: Record<string, { border: string; bg: string; dot: string; text: string }> = {
                blue:   { border: 'border-blue-500/20',   bg: 'bg-blue-500/8',   dot: 'bg-blue-400',   text: 'text-blue-400/80' },
                cyan:   { border: 'border-cyan-500/20',   bg: 'bg-cyan-500/8',   dot: 'bg-cyan-400',   text: 'text-cyan-400/80' },
                violet: { border: 'border-violet-500/20', bg: 'bg-violet-500/8', dot: 'bg-violet-400', text: 'text-violet-400/80' },
                amber:  { border: 'border-amber-500/20',  bg: 'bg-amber-500/8',  dot: 'bg-amber-400',  text: 'text-amber-400/80' },
                green:  { border: 'border-green-500/20',  bg: 'bg-green-500/8',  dot: 'bg-green-400',  text: 'text-green-400/80' },
              };
              const c = colorMap[color] ?? colorMap.blue;
              const anchorHash = anchorId ? `#${anchorId}` : undefined;
              const labelEl = href
                ? <a href={href} target="_blank" rel="noopener noreferrer" className={`mono-label ${c.text} text-xs uppercase tracking-widest hover:underline`}>{label} <span className="opacity-50">&middot; {cards.length}</span></a>
                : <span className={`mono-label ${c.text} text-xs uppercase tracking-widest`}>{label} <span className="opacity-50">&middot; {cards.length}</span></span>;
              return (
                <div className="mb-10" id={anchorId}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-px flex-1 bg-white/6" />
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${c.border} ${c.bg}`}>
                      <span className="relative flex h-1.5 w-1.5">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${c.dot} opacity-60`}></span>
                        <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${c.dot}`}></span>
                      </span>
                      {labelEl}
                      {anchorHash && (
                        <button
                          onClick={() => copyAnchor(anchorHash)}
                          title="Copy link to this group"
                          className="ml-1 inline-flex items-center justify-center w-5 h-5 rounded border border-white/10 bg-white/5 hover:bg-white/10 text-white/30 hover:text-white/60 transition-all duration-200"
                          aria-label={`Copy link to ${label}`}
                        >
                          {copiedAnchor === anchorHash
                            ? <svg className="w-2.5 h-2.5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                            : <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>
                          }
                        </button>
                      )}
                    </div>
                    <div className="h-px flex-1 bg-white/6" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {cards.map((card, i) => (
                      <ServiceCard key={card.id} card={card} index={startIdx + i} />
                    ))}
                  </div>
                </div>
              );
            };

            if (isFiltering) {
              return (
                <div key={filterKey} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredCore.map((card, i) => <ServiceCard key={card.id} card={card} index={i} />)}
                </div>
              );
            }

            return (
              <>
                <CaSubGroup label="PotatoMesh"          color="amber"  cards={potatoCards}   startIdx={0}                                                                                                        anchorId="canada-potatomesh" href="https://potato.meshradionetworks.com/" />
                <CaSubGroup label="Alberta MeshCore"    color="green"  cards={albertaCards}  startIdx={potatoCards.length}                                                                                        anchorId="canada-alberta" href="https://albertamesh.ca/" />
                <CaSubGroup label="Firehose Feeds"      color="blue"   cards={firehoseCards} startIdx={potatoCards.length + albertaCards.length}                                                                   anchorId="canada-firehose" />
                <CaSubGroup label="Chat Streams"         color="cyan"   cards={chatCards}     startIdx={potatoCards.length + albertaCards.length + firehoseCards.length}                                           anchorId="canada-chat" />
                <CaSubGroup label="Maps & Analysis"     color="violet" cards={mapCards}      startIdx={potatoCards.length + albertaCards.length + firehoseCards.length + chatCards.length}                        anchorId="canada-maps" />
              </>
            );
          })()}
          {/* ── Submit a Service CTA ── */}
          <div className="flex flex-col items-center gap-4 pt-6 border-t border-white/6">
            <p className="mono-label text-white/30 text-xs uppercase tracking-widest">Know a Canadian mesh service we're missing?</p>
            <a
              href="https://github.com/wykweb/meshmonitoring/issues/new?template=submit-resource.yml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/12 bg-white/4 hover:bg-white/8 hover:border-white/20 text-white/60 hover:text-white/90 text-sm font-500 transition-all duration-200 group"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
              Submit a Service
              <svg className="w-3.5 h-3.5 opacity-50 group-hover:opacity-80 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>
      )}

      {/* ── Community Services ── */}
      {(!isFiltering || filteredCommunity.length > 0) && (
      <section id="community" className="pb-20 relative">
        <div className="container">
          <SectionDivider label="Community Resources" />

          <div className="mb-10 text-center">
            <p className="mono-label text-cyan-400 uppercase tracking-widest text-xs mb-3">
              Community Network
            </p>
            <h2
              className="text-3xl sm:text-4xl font-700 text-white"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}
            >
              Canadaverse &amp; Regional Hubs
            </h2>
            <p className="text-white/50 mt-3 max-w-xl mx-auto text-sm leading-relaxed">
              Dashboards, maps, wikis, and community hubs from across the Canadian mesh ecosystem.
            </p>
          </div>

          {/* When filtering, show all matching community cards in one flat grid */}
          {isFiltering ? (
            <div key={filterKey} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCommunity.map((card, i) => (
                <ServiceCard key={card.id} card={card} index={i} />
              ))}
            </div>
          ) : (() => {
            const canadaverseIds = ["yyc-custom-mesh", "canadaverse-dashboard", "canadaverse-meshinfo", "canadaverse-node-map", "canadaverse-wiki", "canadaverse-links"];
            const regionalIds    = ["ottawa-mesh", "meshmon-kw", "cedarmesh", "salish-mesh", "vancouver-mesh", "yeg-mesh", "meshmapper-yow-community", "interlink-radio-community"];
            const cedarMeshIds   = ["cedarmesh-discord", "gta-meshcore-map", "cedarmesh-battery-calc", "cedarmesh-rf-calc", "cedarmesh-blog"];
            const meshcoreCanadaIds = ["meshcore-ca-hub", "corescope-home", "corescope-live", "corescope-map", "corescope-channels", "corescope-observers"];
            const canadaverseExtIds = ["waterloo-meshview", "waterloo-meshsense", "canadaverse-adsb", "canadaverse-meshmon", "canadaverse-release-radar"];
            const beaconIds         = ["beacon-meshcore-ca", "beacon-canadaverse"];
            const krabsLagoonIds = ["krabs-lagoon", "krabs-lagoon-room"];
            const socialIds      = ["discord-yyc-meshcore", "telegram-meshmonitoring-channel", "telegram-meshmonitoring-group"];
            const yycCorescopeIds     = ["corescope-yyc-live", "corescope-yyc-map", "corescope-yyc-observers", "corescope-yyc-channels"];
            const corescopeCanadaIds = ["corescope-swbc", "corescope-meshcore-ca-live", "corescope-cartolive-canada"];
            const corescopeUSAIds    = ["corescope-sfbay", "corescope-tennmesh", "corescope-boston", "corescope-cascadia", "corescope-wcmesh", "corescope-letsmesh", "corescope-letsmesh-forum", "corescope-nebraskamesh"];
            const meshcoreAnalyzerIds = [...corescopeCanadaIds, ...corescopeUSAIds];
            const groupedCommunityIds = new Set([...canadaverseIds, ...regionalIds, ...cedarMeshIds, ...meshcoreCanadaIds, ...canadaverseExtIds, ...beaconIds, ...krabsLagoonIds, ...socialIds, ...yycCorescopeIds, ...meshcoreAnalyzerIds]);
            const otherCommunityIds = communityServices.filter(c => !groupedCommunityIds.has(c.id)).map(c => c.id);

            const SubGrp = ({ label, color, ids, startIdx, href, anchorId }: { label: string; color: string; ids: string[]; startIdx: number; href?: string; anchorId?: string }) => {
              const cards = ids.map(id => communityServices.find(c => c.id === id)).filter(Boolean) as typeof communityServices;
              if (cards.length === 0) return null;
              const cm: Record<string, { border: string; bg: string; dot: string; text: string }> = {
                cyan:    { border: 'border-cyan-500/20',    bg: 'bg-cyan-500/8',    dot: 'bg-cyan-400',    text: 'text-cyan-400/80' },
                emerald: { border: 'border-emerald-500/20', bg: 'bg-emerald-500/8', dot: 'bg-emerald-400', text: 'text-emerald-400/80' },
                blue:    { border: 'border-blue-500/20',    bg: 'bg-blue-500/8',    dot: 'bg-blue-400',    text: 'text-blue-400/80' },
                violet:  { border: 'border-violet-500/20',  bg: 'bg-violet-500/8',  dot: 'bg-violet-400',  text: 'text-violet-400/80' },
                sky:     { border: 'border-sky-500/20',     bg: 'bg-sky-500/8',     dot: 'bg-sky-400',     text: 'text-sky-400/80' },
                orange:  { border: 'border-orange-500/20',  bg: 'bg-orange-500/8',  dot: 'bg-orange-400',  text: 'text-orange-400/80' },
                rose:    { border: 'border-rose-500/20',    bg: 'bg-rose-500/8',    dot: 'bg-rose-400',    text: 'text-rose-400/80' },
                indigo:  { border: 'border-indigo-500/20',  bg: 'bg-indigo-500/8',  dot: 'bg-indigo-400',  text: 'text-indigo-400/80' },
              };
              const c = cm[color] ?? cm.cyan;
              const labelContent = (
                <>
                  <span className={`mono-label ${c.text} text-xs uppercase tracking-widest`}>{label} <span className="opacity-50">&middot; {cards.length}</span></span>
                  {href && (
                    <svg className={`w-3 h-3 ${c.text} opacity-60`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 7h10v10" /><path d="M7 17 17 7" />
                    </svg>
                  )}
                </>
              );
              return (
                <div className="mb-8" id={anchorId}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-px flex-1 bg-white/6" />
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer"
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${c.border} ${c.bg} hover:opacity-80 transition-opacity cursor-pointer`}>
                        <span className="relative flex h-1.5 w-1.5">
                          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${c.dot} opacity-60`}></span>
                          <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${c.dot}`}></span>
                        </span>
                        {labelContent}
                      </a>
                    ) : (
                      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${c.border} ${c.bg}`}>
                        <span className="relative flex h-1.5 w-1.5">
                          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${c.dot} opacity-60`}></span>
                          <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${c.dot}`}></span>
                        </span>
                        {labelContent}
                      </div>
                    )}
                    <div className="h-px flex-1 bg-white/6" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {cards.map((card, i) => <ServiceCard key={card.id} card={card} index={startIdx + i} />)}
                  </div>
                </div>
              );
            };

            return (
              <>
                <SubGrp label="Canadaverse Network"    color="cyan"    anchorId="community-canadaverse" ids={canadaverseIds}    startIdx={0} href="https://canadaverse.org" />
                <SubGrp label="Regional Communities"  color="emerald" anchorId="community-regional"    ids={regionalIds}       startIdx={canadaverseIds.length} />
                <SubGrp label="CedarMesh — GTA+"      color="blue"    anchorId="community-gta"         ids={cedarMeshIds}      startIdx={canadaverseIds.length + regionalIds.length}                                                                                href="https://cedarmesh.ca" />
                <SubGrp label="MeshCore Canada"       color="orange"  anchorId="community-meshcore-ca" ids={meshcoreCanadaIds} startIdx={canadaverseIds.length + regionalIds.length + cedarMeshIds.length}                                                          href="https://live.meshcore.ca/#/home" />
                <SubGrp label="Canadaverse Extended"  color="violet"  anchorId="community-extended"    ids={canadaverseExtIds}      startIdx={canadaverseIds.length + regionalIds.length + cedarMeshIds.length + meshcoreCanadaIds.length}                                                                                             href="https://canadaverse.org" />
                <SubGrp label="Krabs Lagoon"          color="teal"    anchorId="community-krabs-lagoon" ids={krabsLagoonIds}   startIdx={canadaverseIds.length + regionalIds.length + cedarMeshIds.length + meshcoreCanadaIds.length + canadaverseExtIds.length}                                                                      href="https://canadaverse.org/krab/lagoon/" />
                <SubGrp label="MeshCore Beacon"        color="indigo"  anchorId="community-meshcore-beacon" ids={beaconIds}      startIdx={canadaverseIds.length + regionalIds.length + cedarMeshIds.length + meshcoreCanadaIds.length + canadaverseExtIds.length + krabsLagoonIds.length}                                           href="https://dev.meshcore.ca/?tab=Map" />
                <SubGrp label="YYC Calgary — CoreScope" color="rose" anchorId="community-yyc-corescope" ids={yycCorescopeIds} startIdx={canadaverseIds.length + regionalIds.length + cedarMeshIds.length + meshcoreCanadaIds.length + canadaverseExtIds.length + krabsLagoonIds.length + beaconIds.length} href="https://corescopeyyc.meshmonitoring.com/#/live" />
                <SubGrp label="CoreScope Analyzers — Canada" color="rose" anchorId="community-corescope-canada" ids={corescopeCanadaIds} startIdx={canadaverseIds.length + regionalIds.length + cedarMeshIds.length + meshcoreCanadaIds.length + canadaverseExtIds.length + krabsLagoonIds.length + beaconIds.length + yycCorescopeIds.length} href="https://live.meshcore.ca/#/live" />
                <SubGrp label="CoreScope Analyzers — USA" color="rose" anchorId="community-corescope-usa" ids={corescopeUSAIds} startIdx={canadaverseIds.length + regionalIds.length + cedarMeshIds.length + meshcoreCanadaIds.length + canadaverseExtIds.length + krabsLagoonIds.length + beaconIds.length + yycCorescopeIds.length + corescopeCanadaIds.length} href="https://live.meshcore.ca/#/live" />
                <SubGrp label="Social &amp; Chat"     color="sky"     anchorId="community-social"      ids={socialIds}              startIdx={canadaverseIds.length + regionalIds.length + cedarMeshIds.length + meshcoreCanadaIds.length + canadaverseExtIds.length + krabsLagoonIds.length + beaconIds.length + yycCorescopeIds.length + meshcoreAnalyzerIds.length} />
                <SubGrp label="More Community Resources" color="cyan" anchorId="community-other" ids={otherCommunityIds} startIdx={communityServices.length - otherCommunityIds.length} />
              </>
            );
          })()}

          {/* ── Submit a Resource CTA ── */}
          <div className="flex flex-col items-center gap-4 pt-6 border-t border-white/6">
            <p className="mono-label text-white/30 text-xs uppercase tracking-widest">Know a resource we're missing?</p>
            <a
              href="https://github.com/wykweb/meshmonitoring/issues/new?template=submit-resource.yml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/12 bg-white/4 hover:bg-white/8 hover:border-white/20 text-white/60 hover:text-white/90 text-sm font-500 transition-all duration-200 group"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
              Submit a Resource
              <svg className="w-3.5 h-3.5 opacity-50 group-hover:opacity-80 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
            <p className="mono-label text-white/20 text-xs text-center max-w-sm">
              Open a GitHub issue or pull request to propose a new community service, tool, or regional hub to be listed on this page.
            </p>
          </div>
        </div>
      </section>
      )}

      {/* ── Resources ── */}
      {(!isFiltering || filteredResources.length > 0) && (
      <section id="resources" className="pb-20 relative">
        <div className="container">
          <SectionDivider label="Resources" />

          <div className="mb-10 text-center">
            <p className="mono-label text-amber-400 uppercase tracking-widest text-xs mb-3">
              Tools &amp; Software
            </p>
            <h2
              className="text-3xl sm:text-4xl font-700 text-white"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}
            >
              Mesh Tools &amp; Resources
            </h2>
            <p className="text-white/50 mt-3 max-w-xl mx-auto text-sm leading-relaxed">
              Open source tools, protocol bridges, relays, and software for Meshtastic &amp; MeshCore operators.
            </p>
          </div>

{(() => {
                        const NINJA_IDS          = new Set(["meshcore-ninja-firmwares", "meshcore-ninja-software"]);
            const MONITORING_BADGES  = new Set(["Software", "MeshMonitor", "Dashboard", "Info"]);
            const BOT_BADGES         = new Set(["Bot"]);
            const PROTOCOL_BADGES    = new Set(["Tool", "Relay", "Directory", "Firehose"]);
            const WARDRIVING_BADGES  = new Set(["Wardriving"]);
            const ninjaCards       = filteredResources.filter(c => NINJA_IDS.has(c.id));
            const monitoringCards  = filteredResources.filter(c => MONITORING_BADGES.has(c.badge) && !NINJA_IDS.has(c.id));
            const botCards         = filteredResources.filter(c => BOT_BADGES.has(c.badge) && !NINJA_IDS.has(c.id));
            const protocolCards    = filteredResources.filter(c => PROTOCOL_BADGES.has(c.badge) && !NINJA_IDS.has(c.id));
            const wardrivingCards  = filteredResources.filter(c => WARDRIVING_BADGES.has(c.badge) && !NINJA_IDS.has(c.id));
            // Catch-all for any badge not in the above groups
            const otherCards       = filteredResources.filter(c =>
              !NINJA_IDS.has(c.id) && !MONITORING_BADGES.has(c.badge) && !BOT_BADGES.has(c.badge) &&
              !PROTOCOL_BADGES.has(c.badge) && !WARDRIVING_BADGES.has(c.badge)
            );

            const SubGroup = ({ label, color, cards, startIdx, anchorId }: { label: string; color: string; cards: typeof filteredResources; startIdx: number; anchorId?: string }) => {
              if (cards.length === 0) return null;
              const colorMap: Record<string, { border: string; bg: string; dot: string; text: string }> = {
                amber:   { border: "border-amber-500/20",   bg: "bg-amber-500/8",   dot: "bg-amber-400",   text: "text-amber-400/80" },
                rose:    { border: "border-rose-500/20",    bg: "bg-rose-500/8",    dot: "bg-rose-400",    text: "text-rose-400/80" },
                violet:  { border: "border-violet-500/20",  bg: "bg-violet-500/8",  dot: "bg-violet-400",  text: "text-violet-400/80" },
                teal:    { border: "border-teal-500/20",    bg: "bg-teal-500/8",    dot: "bg-teal-400",    text: "text-teal-400/80" },
              };
              const c = colorMap[color] ?? colorMap.amber;
              return (
                <div className="mb-10" id={anchorId}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-px flex-1 bg-white/6" />
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${c.border} ${c.bg}`}>
                      <span className="relative flex h-1.5 w-1.5">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${c.dot} opacity-60`}></span>
                        <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${c.dot}`}></span>
                      </span>
                      <span className={`mono-label ${c.text} text-xs uppercase tracking-widest`}>
                        {label} <span className="opacity-50">&middot; {cards.length}</span>
                      </span>
                    </div>
                    <div className="h-px flex-1 bg-white/6" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {cards.map((card, i) => (
                      <ServiceCard key={card.id} card={card} index={startIdx + i} />
                    ))}
                  </div>
                </div>
              );
            };

            return (
              <>
                <SubGroup label="Monitoring Software"  color="amber"  anchorId="resources-monitoring" cards={monitoringCards} startIdx={0} />
                <SubGroup label="Bots &amp; Automation"   color="rose"   anchorId="resources-bots"       cards={botCards}        startIdx={monitoringCards.length} />
                <SubGroup label="Protocol Tools"        color="violet" anchorId="resources-protocol"   cards={protocolCards}   startIdx={monitoringCards.length + botCards.length} />
                <SubGroup label="MeshMapper Coverage"   color="violet" anchorId="resources-wardriving" cards={wardrivingCards} startIdx={monitoringCards.length + botCards.length + protocolCards.length} />
                <SubGroup label="MeshCore Ninja"        color="teal"   anchorId="resources-ninja"      cards={ninjaCards}      startIdx={monitoringCards.length + botCards.length + protocolCards.length + wardrivingCards.length} />
                <SubGroup label="Other Resources"       color="amber"  anchorId="resources-other"      cards={otherCards}      startIdx={monitoringCards.length + botCards.length + protocolCards.length + wardrivingCards.length + ninjaCards.length} />
              </>
            );
          })()}
        </div>
      </section>
      )}

      {/* ── USA Meshtastic Networks ── */}
      {(!isFiltering || filteredUSA.length > 0) && (
      <section id="usa" className="py-16 border-t border-white/6">
        <div className="container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-rose-500/20 bg-rose-500/8 mb-4">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-60"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-rose-400"></span>
                </span>
                <span className="mono-label text-rose-400/80 text-xs uppercase tracking-widest">USA Meshtastic Networks</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl font-700 text-white scroll-mt-28 inline-flex items-center gap-3"
                style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}
              >
                <img src="https://flagcdn.com/20x15/us.png" srcSet="https://flagcdn.com/40x30/us.png 2x" width="20" height="15" alt="USA" className="inline-block rounded-sm mr-1" /> US Regional Mesh Communities
                <button
                  onClick={() => copyAnchor('#usa')}
                  title="Copy link to this section"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-white/30 hover:text-white/70 transition-all duration-200 flex-shrink-0"
                  aria-label="Copy link to USA section"
                >
                  {copiedAnchor === '#usa' ? (
                    <svg className="w-3.5 h-3.5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  ) : (
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>
                  )}
                </button>
              </h2>
              <p className="text-white/40 text-sm mt-2">
                Regional Meshtastic mesh network viewers, maps, and community hubs across the United States.
              </p>
            </div>
          </div>
{(() => {
            const newYorkIds     = ["new-york-mesh", "nyme-sh", "cnymesh", "nyc-mesh-wifi", "mesh-ny-chat"];
            const adjacentNYIds  = ["buffalora-snydermesh", "discord-buffalo-ny", "upstatemesh", "discord-capital-region-ny", "discord-long-island-ny", "discord-rochester-ny", "kaatskills-mesh", "hudson-hams-discord", "discord-westchester-ny"];
            const midAtlanticIds = ["cnjmesh", "forest-edge-nj", "ctmesh", "ctmesh-discord", "phillymesh", "philly-radio-discord", "discord-philly-pa", "delaware-mesh", "wpamesh", "western-pa-mesh"];
            const newEnglandIds  = ["bostonmesh", "discord-ma-meshtastic", "rimesh", "vtmesh"];
            const pnwIds         = ["oregon-mesh", "central-oregon-mesh", "washington-mesh"];
            const floridaIds     = ["south-florida-mesh", "tampa-bay-mesh", "are-you-meshing-with-us", "florida-mesh-discord", "florida-mesh-chat", "florida-mesh-firehose", "florida-mesh-map"];
            const southeastIds   = ["tennmesh", "tennmesh-corescope", "ncmesh", "georgia-mesh-community", "north-georgia-mesh", "north-georgia-mesh-chat"];
            const texasIds       = ["ntxmesh", "austin-mesh", "central-texas-mesh-discord", "cypress-texas-mesh"];
            const nevadaIds      = ["lasmesh-community", "lasmesh-discord", "lasmesh-meshbot-dashboard", "lasmesh-nodes"];
            const nebraskaIds    = ["nebraskamesh-community", "corescope-nebraskamesh"];
            const allGroupedIds  = [...newYorkIds, ...adjacentNYIds, ...midAtlanticIds, ...newEnglandIds, ...pnwIds, ...floridaIds, ...southeastIds, ...texasIds, ...nevadaIds, ...nebraskaIds];
            const newYorkCards        = filteredUSA.filter(c => newYorkIds.includes(c.id));
            const adjacentNYCards     = filteredUSA.filter(c => adjacentNYIds.includes(c.id));
            const newEnglandCards     = filteredUSA.filter(c => newEnglandIds.includes(c.id));
            const pnwCards            = filteredUSA.filter(c => pnwIds.includes(c.id));
            const floridaCards        = filteredUSA.filter(c => floridaIds.includes(c.id));
            const southeastCards      = filteredUSA.filter(c => southeastIds.includes(c.id));
            const midAtlanticCards    = filteredUSA.filter(c => midAtlanticIds.includes(c.id));
            const texasCards          = filteredUSA.filter(c => texasIds.includes(c.id));
            const nevadaCards         = filteredUSA.filter(c => nevadaIds.includes(c.id));
            const nebraskaCards       = filteredUSA.filter(c => nebraskaIds.includes(c.id));
            const meshCommunityCards  = filteredUSA.filter(c => c.badge === "Community" && !allGroupedIds.includes(c.id));
            const meshViewCards       = filteredUSA.filter(c => c.badge !== "MeshMonitor" && c.badge !== "MeshInfo" && c.badge !== "Community" && !allGroupedIds.includes(c.id));
            const meshMonitorCards    = filteredUSA.filter(c => c.badge === "MeshMonitor" && !allGroupedIds.includes(c.id));
            const meshInfoCards       = filteredUSA.filter(c => c.badge === "MeshInfo" && !allGroupedIds.includes(c.id));

            const USASubGroup = ({ label, color, linkHref, anchorId, cards, startIdx }: { label: string; color: string; linkHref?: string; anchorId?: string; cards: typeof filteredUSA; startIdx: number }) => {
              if (cards.length === 0) return null;
              const colorMap: Record<string, { border: string; bg: string; dot: string; text: string; hover: string }> = {
                sky:     { border: "border-sky-500/20",     bg: "bg-sky-500/8",     dot: "bg-sky-400",     text: "text-sky-400/80",     hover: "hover:text-sky-300" },
                rose:    { border: "border-rose-500/20",    bg: "bg-rose-500/8",    dot: "bg-rose-400",    text: "text-rose-400/80",    hover: "hover:text-rose-300" },
                emerald: { border: "border-emerald-500/20", bg: "bg-emerald-500/8", dot: "bg-emerald-400", text: "text-emerald-400/80", hover: "hover:text-emerald-300" },
                green:   { border: "border-green-500/20",   bg: "bg-green-500/8",   dot: "bg-green-400",   text: "text-green-400/80",   hover: "hover:text-green-300" },
                violet:  { border: "border-violet-500/20",  bg: "bg-violet-500/8",  dot: "bg-violet-400",  text: "text-violet-400/80",  hover: "hover:text-violet-300" },
                teal:    { border: "border-teal-500/20",    bg: "bg-teal-500/8",    dot: "bg-teal-400",    text: "text-teal-400/80",    hover: "hover:text-teal-300" },
                indigo:  { border: "border-indigo-500/20",  bg: "bg-indigo-500/8",  dot: "bg-indigo-400",  text: "text-indigo-400/80",  hover: "hover:text-indigo-300" },
                amber:   { border: "border-amber-500/20",   bg: "bg-amber-500/8",   dot: "bg-amber-400",   text: "text-amber-400/80",   hover: "hover:text-amber-300" },
                orange:  { border: "border-orange-500/20",  bg: "bg-orange-500/8",  dot: "bg-orange-400",  text: "text-orange-400/80",  hover: "hover:text-orange-300" },
              };
              const c = colorMap[color] ?? colorMap.sky;
              const anchorHash = anchorId ? `#${anchorId}` : undefined;
              const labelEl = linkHref ? (
                <a href={linkHref} target="_blank" rel="noopener noreferrer"
                  className={`mono-label ${c.text} text-xs uppercase tracking-widest ${c.hover} transition-colors duration-150 flex items-center gap-1`}>
                  {label} <span className="opacity-50">&middot; {cards.length}</span>
                  <svg className="w-3 h-3 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 7h10v10" /><path d="M7 17 17 7" />
                  </svg>
                </a>
              ) : (
                <span className={`mono-label ${c.text} text-xs uppercase tracking-widest`}>
                  {label} <span className="opacity-50">&middot; {cards.length}</span>
                </span>
              );
              return (
                <div className="mb-10" id={anchorId}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-px flex-1 bg-white/6" />
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${c.border} ${c.bg}`}>
                      <span className="relative flex h-1.5 w-1.5">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${c.dot} opacity-60`}></span>
                        <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${c.dot}`}></span>
                      </span>
                      {labelEl}
                      {anchorHash && (
                        <button
                          onClick={() => copyAnchor(anchorHash)}
                          title="Copy link to this group"
                          className="ml-1 inline-flex items-center justify-center w-5 h-5 rounded border border-white/10 bg-white/5 hover:bg-white/10 text-white/30 hover:text-white/60 transition-all duration-200"
                          aria-label={`Copy link to ${label}`}
                        >
                          {copiedAnchor === anchorHash
                            ? <svg className="w-2.5 h-2.5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                            : <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>
                          }
                        </button>
                      )}
                    </div>
                    <div className="h-px flex-1 bg-white/6" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {cards.map((card, i) => <ServiceCard key={card.id} card={card} index={startIdx + i} />)}
                  </div>
                </div>
              );
            };

            return (
              <>
                {/* helper to accumulate startIdx cleanly */}
                {(() => {
                  let idx = 0;
                  const grp = (label: string, color: string, cards: typeof filteredUSA, anchorId?: string, linkHref?: string) => {
                    const el = <USASubGroup key={anchorId} label={label} color={color} anchorId={anchorId} linkHref={linkHref} cards={cards} startIdx={idx} />;
                    idx += cards.length;
                    return el;
                  };
                  return (
                    <>
                      {grp("New York Networks",          "violet",  newYorkCards,       "usa-new-york")}
                      {grp("Adjacent NY Meshes",          "indigo",  adjacentNYCards,    "usa-adjacent-ny")}
                      {grp("Mid-Atlantic — PA / NJ / CT / DE", "sky", midAtlanticCards, "usa-midatlantic")}
                      {grp("New England",                "amber",   newEnglandCards,    "usa-new-england")}
                      {grp("Pacific Northwest",          "teal",    pnwCards,           "usa-pnw")}
                      {grp("Florida — Are You Meshing With Us?", "rose", floridaCards, "usa-florida", "https://areyoumeshingwith.us/")}
                      {grp("Southeast USA — TN / NC / GA", "amber", southeastCards, "usa-southeast")}
                      {grp("Texas",                      "orange",  texasCards,         "usa-texas")}
                      {grp("Nevada — Las Vegas",          "amber",   nevadaCards,        "usa-nevada",   "https://lasmesh.com/")}
                      {grp("Nebraska",                    "green",   nebraskaCards,      "usa-nebraska",  "https://nebraskamesh.net/")}
                      {grp("Community Hubs",             "green",   meshCommunityCards, "usa-community")}
                      {grp("MeshView & Map Viewers",     "sky",     meshViewCards,      "usa-meshview")}
                      {grp("MeshMonitor Instances",      "rose",    meshMonitorCards,   "usa-meshmonitor", "https://meshmonitor.org/")}
                      {grp("MeshInfo Instances",         "emerald", meshInfoCards,      "usa-meshinfo",    "https://github.com/MeshAddicts/meshinfo")}
                    </>
                  );
                })()}
              </>
            );
          })()}
          {/* ── Submit a Service CTA ── */}
          <div className="flex flex-col items-center gap-4 pt-6 border-t border-white/6">
            <p className="mono-label text-white/30 text-xs uppercase tracking-widest">Know a USA mesh service we're missing?</p>
            <a
              href="https://github.com/wykweb/meshmonitoring/issues/new?template=submit-resource.yml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/12 bg-white/4 hover:bg-white/8 hover:border-white/20 text-white/60 hover:text-white/90 text-sm font-500 transition-all duration-200 group"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
              Submit a Service
              <svg className="w-3.5 h-3.5 opacity-50 group-hover:opacity-80 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" /><path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>
      )}

      {/* ── No results state ── */}
      {isFiltering && totalVisible === 0 && (
        <div className="py-24 flex flex-col items-center gap-4 text-center">
          <svg className="w-12 h-12 text-white/15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <p className="text-white/40 text-sm">No services match <span className="text-white/70 font-medium">&ldquo;{searchQuery}&rdquo;</span></p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="mono-label text-xs px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-white/40 hover:text-white/70 hover:bg-white/8 transition-all duration-200"
          >
            Clear filter
          </button>
        </div>
      )}

      {/* ── Community Articles section ── */}
      {(!isFiltering || filteredArticles.length > 0) && (
        <section id="articles" className="py-14 scroll-mt-28">
          <div className="container">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-8 rounded-full bg-orange-500/60"></div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-700 text-white" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}>Community Articles</h2>
                  <span className="mono-label text-orange-400/60 text-xs uppercase tracking-widest">· {filteredArticles.length}</span>
                  {newArticles > 0 && <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[9px] font-bold leading-none">{newArticles}</span>}
                </div>
                <p className="text-white/30 text-xs mt-0.5">Guides, tutorials, and community write-ups about Meshtastic &amp; MeshCore</p>
              </div>
            </div>
            <div key={filterKey} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredArticles.map((card, i) => <ServiceCard key={card.id} card={card} index={i} />)}
            </div>
          </div>
        </section>
      )}

      {/* ── Submit a Resource CTA ── */}
      {!isFiltering && (
      <section className="py-14 border-t border-white/6">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/8 mb-5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400"></span>
              </span>
              <span className="mono-label text-emerald-400/80 text-xs uppercase tracking-widest">Community Contributions</span>
            </div>
            <h2
              className="text-xl sm:text-2xl font-700 text-white mb-3"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}
            >
              Know a mesh resource we&apos;re missing?
            </h2>
            <p className="text-white/40 text-sm mb-6 leading-relaxed">
              MeshMonitoring.com is community-maintained. If you operate or know of a mesh network tool,
              regional map, firehose feed, or community hub that should be listed here, open a GitHub issue
              and we&apos;ll review it for inclusion.
            </p>
            <a
              href="https://github.com/wykweb/meshmonitoring/issues/new?template=submit-resource.yml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-sm font-medium hover:bg-emerald-500/20 hover:border-emerald-500/50 hover:text-emerald-200 transition-all duration-200"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              Submit a Resource
              <svg className="w-3.5 h-3.5 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>
      )}

      {/* ── About ── */}
      <section className="py-16 border-t border-white/6">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6">
              <RadioIcon className="w-4 h-4 text-cyan-400" />
              <span className="mono-label text-white/50 text-xs">About the Project</span>
            </div>
            <h2
              className="text-2xl sm:text-3xl font-700 text-white mb-4"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}
            >
              Community-Driven Mesh Intelligence
            </h2>
            <p className="text-white/50 leading-relaxed text-sm sm:text-base">
              MeshMonitoring.com is an open, community-operated platform providing real-time observability
              for Meshtastic and MeshCore radio mesh networks across Calgary (YYC) and Canada. All services
              are volunteer-run and designed to help mesh operators understand network health, node connectivity,
              and packet flow without requiring any proprietary infrastructure.
            </p>
            {/* Footer logo */}
            <div className="flex justify-center mt-10">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663459784497/HNPJdRREoZxPBHo4cuB8dc/meshmonitoring-logo_2abe0e44.png"
                alt="MeshMonitoring.com — Bearspaw Den"
                title="MeshMonitoring.com — Bearspaw Den, Calgary AB"
                loading="lazy"
                decoding="async"
                width="224"
                height="224"
                className="w-48 h-48 sm:w-56 sm:h-56 rounded-full object-cover ring-2 ring-green-500/20 shadow-[0_0_64px_rgba(34,197,94,0.10)] opacity-90 hover:opacity-100 hover:ring-green-500/40 hover:shadow-[0_0_80px_rgba(34,197,94,0.20)] transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-white/6 pt-8 pb-6">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663459784497/HNPJdRREoZxPBHo4cuB8dc/meshmonitoring-logo_2abe0e44.png"
              alt="MeshMonitoring.com"
              title="MeshMonitoring.com — Bearspaw Den, Calgary AB"
              className="w-7 h-7 rounded-full object-cover ring-1 ring-green-500/20 opacity-70 hover:opacity-100 hover:ring-green-500/40 transition-all duration-300"
            />
            <span className="mono-label text-white/30 text-xs">meshmonitoring.com</span>
          </div>
          <p className="mono-label text-white/20 text-xs text-center">
            Community mesh network monitoring — YYC &amp; Canada
          </p>
          <div className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
            <span className="mono-label text-emerald-500/60 text-xs">Operational</span>
          </div>
        </div>
        {/* Social links row */}
        <div className="container">
          <div className="flex items-center justify-center gap-5 mb-5">
            <a
              href="https://discord.gg/CznDhsRWnJ"
              target="_blank"
              rel="noopener noreferrer"
              title="Join YYC MeshCore Network - Discord Channel"
              className="text-white/30 hover:text-[#5865F2] transition-colors duration-200"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.032.054a19.9 19.9 0 0 0 5.993 3.03.077.077 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
            </a>
            <a
              href="https://t.me/meshmonitoring"
              target="_blank"
              rel="noopener noreferrer"
              title="Mesh Monitoring Telegram Channel"
              className="text-white/30 hover:text-[#229ED9] transition-colors duration-200"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>
            <a
              href="https://t.me/meshmonitoringgroup"
              target="_blank"
              rel="noopener noreferrer"
              title="Mesh Monitoring Telegram Group"
              className="text-white/30 hover:text-[#229ED9] transition-colors duration-200"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>
            <a
              href="https://t.me/+3XvTwby0GW1jYTU5"
              target="_blank"
              rel="noopener noreferrer"
              title="Mesh Networks on Telegram"
              className="text-white/30 hover:text-[#229ED9] transition-colors duration-200"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>
            <a
              href="https://github.com/wykweb/meshmonitoring"
              target="_blank"
              rel="noopener noreferrer"
              title="View on GitHub"
              className="text-white/30 hover:text-white/70 transition-colors duration-200"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
          </div>
        </div>
        {/* Legal disclaimer */}
        <div className="container">
          <div className="border-t border-white/6 pt-5">
            <p className="mono-label text-white/30 text-xs text-center mb-3">
              Directory last updated:{" "}
              <span className="text-white/45">{new Date("2026-05-07").toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" })}</span>
              {" · "}
              <span className="text-white/30">{coreServices.length + communityServices.length + resourceServices.length + usaServices.length} services listed</span>
            </p>
            <p className="mono-label text-white/20 text-xs text-center leading-relaxed max-w-3xl mx-auto">
              <span className="text-white/30 font-medium">Note:</span> We are not affiliated with Meshtastic or Meshcore.{" "}
              &copy; 2026 MeshMonitoring.com. MeshMonitoring.com is not affiliated with Meshtastic or Meshcore.{" "}
              Meshtastic and Meshcore are registered trademarks of the Meshtastic respective Meshcore Projects.{" "}
              MeshMonitoring.com makes reference to Meshtastic &amp; Meshcore under the M Powered community fair&#8209;use guidelines.
            </p>
          </div>
        </div>
      </footer>

      {/* ── Back to top floating button ── */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-50 p-3 rounded-full border border-white/15 bg-white/8 backdrop-blur-md text-white/60 hover:text-white hover:bg-white/15 hover:border-white/30 shadow-lg transition-all duration-300"
        style={{
          opacity: showBackToTop ? 1 : 0,
          pointerEvents: showBackToTop ? "auto" : "none",
          transform: showBackToTop ? "translateY(0)" : "translateY(16px)",
        }}
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>

    </div>
  );
}
