export type LayerTone = "green" | "blue" | "yellow" | "pink" | "orange";

export type ArchNode = {
  id: string;
  label: string;
  sublabel: string;
  layer: string;
  tone: LayerTone;
  edgeLabel?: string;
};

export type ArchTier = {
  id: string;
  name: string;
  badge: string;
  nodes: ArchNode[];
  connector?: string;
};

export type StickyNote = {
  text: string;
  tag: string;
  bg: string;
  rotate: number;
};

export type ChartBar = {
  label: string;
  value: number;
  note: string;
  color: string;
};

export type RingMetric = {
  label: string;
  value: string;
  percent: number;
  caption: string;
  color: string;
};

export type ArchitectureSpec = {
  title: string;
  subtitle: string;
  envLabel: string;
  tiers: ArchTier[];
  uxStates: { label: string; tone: LayerTone }[];
  bars: ChartBar[];
  ring: RingMetric;
  stickies: StickyNote[];
};

export const TONE_STYLES: Record<LayerTone, { bg: string; soft: string; border: string; ink: string }> = {
  green: { bg: "#16b06a", soft: "var(--ca-mint)", border: "#0f7a49", ink: "var(--ca-ink)" },
  blue: { bg: "#2b57d6", soft: "var(--ca-cyan)", border: "#1f3fa0", ink: "var(--ca-ink)" },
  yellow: { bg: "#f7c948", soft: "var(--ca-yellow-soft)", border: "#b88f18", ink: "var(--ca-ink)" },
  pink: { bg: "#ff4d8d", soft: "var(--ca-pink-soft)", border: "#c22b62", ink: "var(--ca-ink)" },
  orange: { bg: "#ff6a35", soft: "var(--ca-chrome)", border: "#c44517", ink: "var(--ca-ink)" },
};

export const ARCHITECTURE_BY_ID: Record<string, ArchitectureSpec> = {
  "template-management": {
    title: "Template Management System",
    subtitle: "Progressive configuration flow with separated UI, shared state, and server-state caching",
    envLabel: "ARCHITECTURE",
    tiers: [
      {
        id: "ui",
        name: "Layer 01 · Presentation",
        badge: "UI Components",
        connector: "user actions",
        nodes: [
          { id: "fb", label: "Form Builder", sublabel: "Dynamic section sequencing", layer: "UI", tone: "green" },
          { id: "fr", label: "Field Renderer", sublabel: "Schema-driven inputs", layer: "UI", tone: "green" },
          { id: "pv", label: "Live Preview", sublabel: "Instant template snapshot", layer: "UI", tone: "blue" },
        ],
      },
      {
        id: "state",
        name: "Layer 02 · State & Rules",
        badge: "Client + Cache",
        connector: "typed requests",
        nodes: [
          { id: "val", label: "Validation Engine", sublabel: "Dependency-aware rules", layer: "Rules", tone: "yellow" },
          { id: "rdx", label: "Redux Toolkit", sublabel: "Shared workflow state", layer: "App State", tone: "pink" },
          { id: "tq", label: "TanStack Query", sublabel: "Server cache & retries", layer: "Cache", tone: "blue" },
        ],
      },
      {
        id: "api",
        name: "Layer 03 · Services",
        badge: "REST Backend",
        nodes: [
          { id: "rest", label: "REST APIs", sublabel: "Versioned template CRUD", layer: "API", tone: "orange" },
          { id: "schema", label: "Template Store", sublabel: "Reusable config schemas", layer: "Data", tone: "green" },
          { id: "err", label: "Recovery Handler", sublabel: "Explicit error states", layer: "UX", tone: "pink" },
        ],
      },
    ],
    uxStates: [
      { label: "Progressive Step", tone: "green" },
      { label: "Field Dependency", tone: "yellow" },
      { label: "Live Validation", tone: "blue" },
      { label: "Loading Skeleton", tone: "orange" },
      { label: "API Error / Retry", tone: "pink" },
    ],
    bars: [
      { label: "Component Reuse", value: 92, note: "Shared primitives", color: "#16b06a" },
      { label: "State Separation", value: 88, note: "UI vs server cache", color: "#2b57d6" },
      { label: "Error Coverage", value: 84, note: "Explicit recovery", color: "#ff4d8d" },
      { label: "Config Flexibility", value: 95, note: "Schema-driven", color: "#f7c948" },
    ],
    ring: {
      label: "Reusable Flow",
      value: "3 Layers",
      percent: 90,
      caption: "Isolated, independently testable stages",
      color: "#16b06a",
    },
    stickies: [
      {
        tag: "Why Progressive?",
        text: "Rejected one giant form & multi-screen hops — reveal only options that matter now!",
        bg: "var(--ca-yellow-soft)",
        rotate: -2,
      },
      {
        tag: "State Rule",
        text: "Transient UI stays local. Shared workflow lives in Redux. API data stays in TanStack Query.",
        bg: "var(--ca-mint)",
        rotate: 1.5,
      },
      {
        tag: "No Silent Bugs",
        text: "Every loading, empty, validation & failure state is designed as a first-class feature.",
        bg: "var(--ca-pink-soft)",
        rotate: -1.5,
      },
    ],
  },

  "ai-powered-saas": {
    title: "AI-Powered SaaS Platform",
    subtitle: "End-to-end full-stack workflow uniting JWT auth, RBAC, AI inference, and Razorpay payments",
    envLabel: "FULL-STACK SAAS FLOW",
    tiers: [
      {
        id: "client",
        name: "Layer 01 · Client",
        badge: "React App",
        connector: "signed JWT + payloads",
        nodes: [
          { id: "fe", label: "React Frontend", sublabel: "Responsive & animated UI", layer: "Client", tone: "green" },
          { id: "prompt", label: "Prompt Studio", sublabel: "Context & style controls", layer: "AI UX", tone: "blue" },
          { id: "credits", label: "Credit Wallet", sublabel: "Real-time usage balance", layer: "Billing", tone: "yellow" },
        ],
      },
      {
        id: "security",
        name: "Layer 02 · Security & API",
        badge: "Protected Routes",
        connector: "authorized calls",
        nodes: [
          { id: "jwt", label: "JWT Auth", sublabel: "Token verify & sessions", layer: "Auth", tone: "orange" },
          { id: "rbac", label: "RBAC Guard", sublabel: "Role-based permissions", layer: "Security", tone: "pink" },
          { id: "exp", label: "Express Backend", sublabel: "Single source of truth", layer: "Server", tone: "green" },
        ],
      },
      {
        id: "services",
        name: "Layer 03 · Core Services",
        badge: "Data · AI · Pay",
        nodes: [
          { id: "mongo", label: "MongoDB", sublabel: "Users, assets & history", layer: "Database", tone: "green" },
          { id: "ai", label: "AI APIs", sublabel: "Model inference gateway", layer: "AI Engine", tone: "blue" },
          { id: "pay", label: "Razorpay", sublabel: "Verified payment webhooks", layer: "Payments", tone: "yellow" },
        ],
      },
    ],
    uxStates: [
      { label: "Token Verified", tone: "green" },
      { label: "Role Checked", tone: "pink" },
      { label: "Generating Art", tone: "blue" },
      { label: "Payment Pending", tone: "yellow" },
      { label: "Quota / Retry", tone: "orange" },
    ],
    bars: [
      { label: "Backend Security", value: 94, note: "JWT + RBAC guards", color: "#ff6a35" },
      { label: "AI Integration", value: 90, note: "Server-proxied calls", color: "#2b57d6" },
      { label: "Payment Integrity", value: 92, note: "Backend-verified", color: "#f7c948" },
      { label: "UX Polish", value: 88, note: "Animated states", color: "#16b06a" },
    ],
    ring: {
      label: "Trust Boundary",
      value: "100%",
      percent: 100,
      caption: "AI keys, roles & payments stay server-side",
      color: "#2b57d6",
    },
    stickies: [
      {
        tag: "Backend First",
        text: "Never trust client-side credits or Razorpay amounts — backend verifies everything.",
        bg: "var(--ca-yellow-soft)",
        rotate: 2,
      },
      {
        tag: "Real Product",
        text: "AI isn't a thin API wrapper — auth, history, limits & billing surround the prompt.",
        bg: "var(--ca-cyan)",
        rotate: -1.5,
      },
      {
        tag: "RBAC Ready",
        text: "Protected API routes verify both identity (JWT) and permissions (Role) before inference.",
        bg: "var(--ca-mint)",
        rotate: 1,
      },
    ],
  },

  "fintech-customer-platform": {
    title: "Fintech Customer Platform",
    subtitle: "Layered React Native architecture powering onboarding, loan journeys, and configurable offers",
    envLabel: "MOBILE · 10K+ USERS",
    tiers: [
      {
        id: "app",
        name: "Layer 01 · Mobile Shell",
        badge: "React Native",
        connector: "routes · types · props",
        nodes: [
          { id: "nav", label: "Navigation", sublabel: "Non-linear journey routing", layer: "Routing", tone: "green" },
          { id: "ts", label: "TypeScript", sublabel: "Strict API contracts", layer: "Safety", tone: "blue" },
          { id: "ui", label: "Reusable UI Kit", sublabel: "Shared mobile components", layer: "Design", tone: "green" },
        ],
      },
      {
        id: "state",
        name: "Layer 02 · Layered State",
        badge: "Single Source",
        connector: "authenticated REST",
        nodes: [
          { id: "local", label: "Local UI State", sublabel: "Focus, scroll & Lottie", layer: "Ephemeral", tone: "yellow" },
          { id: "rdx", label: "Redux Toolkit", sublabel: "Loan & KYC business state", layer: "Global", tone: "pink" },
          { id: "cfg", label: "Rule Config", sublabel: "Backend-driven flows", layer: "Dynamic", tone: "blue" },
        ],
      },
      {
        id: "net",
        name: "Layer 03 · Backend & Trust",
        badge: "APIs · Auth",
        nodes: [
          { id: "rest", label: "REST APIs", sublabel: "Offers, KYC & disbursal", layer: "Services", tone: "orange" },
          { id: "jwt", label: "JWT Auth Flows", sublabel: "Token refresh & guards", layer: "Security", tone: "pink" },
          { id: "ux", label: "Recovery Paths", sublabel: "Clear retry & fallback UI", layer: "UX States", tone: "green" },
        ],
      },
    ],
    uxStates: [
      { label: "Onboarding", tone: "green" },
      { label: "KYC Pending", tone: "yellow" },
      { label: "Offer Ready", tone: "blue" },
      { label: "Loading State", tone: "orange" },
      { label: "Error / Retry", tone: "pink" },
    ],
    bars: [
      { label: "State Consistency", value: 94, note: "Zero drift across screens", color: "#ff4d8d" },
      { label: "Type Safety", value: 91, note: "Strict TS contracts", color: "#2b57d6" },
      { label: "Config Flexibility", value: 87, note: "No-release updates", color: "#f7c948" },
      { label: "Failure Recovery", value: 93, note: "Explicit retry UX", color: "#16b06a" },
    ],
    ring: {
      label: "Active Scale",
      value: "10K+",
      percent: 88,
      caption: "Production customers across loan flows",
      color: "#ff4d8d",
    },
    stickies: [
      {
        tag: "Financial Trust",
        text: "In fintech, stale UI breaks trust fast — state models real business stages, not screens.",
        bg: "var(--ca-pink-soft)",
        rotate: -2,
      },
      {
        tag: "3-Layer State",
        text: "Keep animations local, loan/KYC state in Redux, and server data cleanly cached.",
        bg: "var(--ca-yellow-soft)",
        rotate: 1.5,
      },
      {
        tag: "No App Release",
        text: "Finance rules change often — backend configs drive offers & UI branches dynamically.",
        bg: "var(--ca-mint)",
        rotate: -1,
      },
    ],
  },

  "fintech-modernization": {
    title: "Fintech Modernization",
    subtitle: "Controlled migration from Legacy React 15 to observable Next.js transaction platform",
    envLabel: "REACT 15 → NEXT.JS",
    tiers: [
      {
        id: "migration",
        name: "Layer 01 · Foundation",
        badge: "Next.js Core",
        connector: "progressive routes",
        nodes: [
          { id: "leg", label: "Legacy React 15", sublabel: "Tightly coupled baseline", layer: "Before", tone: "orange" },
          { id: "next", label: "Next.js App", sublabel: "Modular route architecture", layer: "After", tone: "green" },
          { id: "susp", label: "Suspense Loading", sublabel: "Non-blocking transitions", layer: "Perf", tone: "blue" },
        ],
      },
      {
        id: "state",
        name: "Layer 02 · State & Insight",
        badge: "Observable UI",
        connector: "cached queries",
        nodes: [
          { id: "rdx", label: "Redux Toolkit", sublabel: "Shared app & filter state", layer: "App State", tone: "pink" },
          { id: "tq", label: "TanStack Query", sublabel: "Fetch, cache & invalidate", layer: "Server", tone: "yellow" },
          { id: "dash", label: "Tx Dashboard", sublabel: "Charts, filters & trends", layer: "Analytics", tone: "blue" },
        ],
      },
      {
        id: "ops",
        name: "Layer 03 · Settlement Ops",
        badge: "Explicit States",
        nodes: [
          { id: "api", label: "Transaction APIs", sublabel: "REST settlement services", layer: "Backend", tone: "orange" },
          { id: "data", label: "Financial Ledger", sublabel: "Consistent payment records", layer: "Data", tone: "green" },
          { id: "notif", label: "Alert System", sublabel: "Unified errors & toasts", layer: "Ops UX", tone: "pink" },
        ],
      },
    ],
    uxStates: [
      { label: "Pending", tone: "yellow" },
      { label: "Processing", tone: "blue" },
      { label: "Successful", tone: "green" },
      { label: "Failed / Retry", tone: "pink" },
      { label: "Excess / Unexpected", tone: "orange" },
    ],
    bars: [
      { label: "Performance", value: 91, note: "Suspense + caching", color: "#16b06a" },
      { label: "Observability", value: 95, note: "Live tx dashboard", color: "#2b57d6" },
      { label: "Payment Clarity", value: 93, note: "5 explicit tx states", color: "#ff6a35" },
      { label: "Maintainability", value: 89, note: "Clean feature bounds", color: "#ff4d8d" },
    ],
    ring: {
      label: "Migration Risk",
      value: "Low",
      percent: 92,
      caption: "Preserved every critical business rule",
      color: "#ff6a35",
    },
    stickies: [
      {
        tag: "Why Controlled?",
        text: "A full rewrite risks losing edge-case finance rules. We kept logic & replaced the foundation.",
        bg: "var(--ca-yellow-soft)",
        rotate: -1.8,
      },
      {
        tag: "Beyond Happy Path",
        text: "Payments aren't just pass/fail — handle Pending, Processing, Failed & Excess explicitly!",
        bg: "var(--ca-pink-soft)",
        rotate: 1.5,
      },
      {
        tag: "Daily Visibility",
        text: "Replaced endless transaction tables with filterable charts, trends & real-time alerts.",
        bg: "var(--ca-cyan)",
        rotate: -1,
      },
    ],
  },
};
