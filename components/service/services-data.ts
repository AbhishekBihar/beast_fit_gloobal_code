/* =========================================================
   SERVICE TYPES
========================================================= */

export type ServiceCategory =
  | "All Plans"
  | "Specialized"
  | "Management"
  | "Support";

export type ServiceIconType =
  | "utensils"
  | "runner"
  | "scales"
  | "bicep"
  | "heart"
  | "butterfly"
  | "droplet"
  | "sparkles"
  | "calendar"
  | "users"
  | "message"
  | "award"
  | "flame";

export type ServiceRow = 1 | 2 | 3 | 4 | 5;

export interface WellnessService {
  id: string;

  title: string;
  subtitle?: string;
  description?: string;

  category: Exclude<ServiceCategory, "All Plans">;
  tags?: readonly string[];

  // Layout configuration
  row?: ServiceRow;
  colSpan?: 1 | 2 | 3;

  // Visual configuration
  iconType?: ServiceIconType;

  // Display configuration
  featured?: boolean;
  className?: string;
}

/* =========================================================
   SERVICE CATEGORIES
========================================================= */

export const CATEGORIES: ServiceCategory[] = [
  "All Plans",
  "Specialized",
  "Management",
  "Support",
];

/* =========================================================
   WELLNESS SERVICES
========================================================= */

export const WELLNESS_SERVICES: WellnessService[] = [
  // ------------------------------------
  // ROW 1: PLANS & CORE GOALS
  // ------------------------------------
  {
    id: "customized-diet-plan",
    title: "Customized Diet Plan",
    subtitle:
      "Tailored nutrition guidance designed around your food preferences, goals, and daily routine.",
    category: "Specialized",
    tags: ["Nutrition & Meals", "Weekly 1-on-1 Consultation"],
    row: 1,
    iconType: "utensils",
  },
  {
    id: "customized-workout-plan",
    title: "Customized Workout Plan",
    subtitle:
      "Personalized exercise schedules, form guidance, and progression tracking for any fitness level.",
    category: "Specialized",
    tags: ["Fitness & Strength", "Home & Gym Options"],
    row: 1,
    iconType: "runner",
  },
  {
    id: "weight-loss-gain",
    title: "Weight Loss / Weight Gain",
    subtitle:
      "Sustainable body composition transformation focused on lasting habits, caloric balance, and health.",
    category: "Specialized",
    tags: ["Body Composition", "Targeted Milestones"],
    row: 1,
    iconType: "scales",
  },
  {
    id: "muscle-building",
    title: "Muscle Building",
    subtitle:
      "Hypertrophy-focused training, macronutrient guidance, and recovery protocols for lean mass.",
    category: "Specialized",
    tags: ["Strength Training", "Progressive Overload"],
    row: 1,
    iconType: "bicep",
  },

  // ------------------------------------
  // ROW 2: SPECIALIZED CARE
  // ------------------------------------
  {
    id: "special-population-care",
    title: "Special Population Care",
    subtitle:
      "Tailored movement and nutrition programs built around unique physiological needs and adaptations.",
    category: "Specialized",
    tags: ["Tailored Care", "Safe Progression"],
    row: 2,
    iconType: "heart",
  },
  {
    id: "fertility-reproductive-wellness",
    title: "Fertility & Reproductive Wellness",
    subtitle:
      "General wellness guidance on balanced nutrition, stress management and daily habits alongside advice from your healthcare provider.",
    category: "Specialized",
    tags: ["Reproductive Health", "Holistic Guidance"],
    row: 2,
    iconType: "sparkles",
  },
  {
    id: "womens-special-health",
    title: "Women's Special Health Support",
    subtitle:
      "Women's fitness and lifestyle support focused on movement, strength, energy and recovery across life stages.",
    category: "Specialized",
    tags: ["Women's Health", "Personalized Care"],
    row: 2,
    iconType: "heart",
  },
  {
    id: "menopause-wellness",
    title: "Menopause & Perimenopause Wellness",
    subtitle:
      "Fitness and lifestyle guidance for women navigating menopause or perimenopause, tailored to individual goals and abilities.",
    category: "Specialized",
    tags: ["Transition Care", "Metabolic & Bone Health"],
    row: 2,
    iconType: "sparkles",
  },
  {
    id: "teenage-exercise-support",
    title: "Teenage Exercise Support",
    subtitle:
      "Age-appropriate movement coaching focused on safe activity habits, confidence and fitness fundamentals.",
    category: "Specialized",
    tags: ["Youth Fitness", "Healthy Habits"],
    row: 2,
    iconType: "runner",
  },

  // ------------------------------------
  // ROW 3: CONDITION MANAGEMENT
  // ------------------------------------
  {
    id: "pcod-pcos",
    title: "PCOD / PCOS Lifestyle Support",
    subtitle:
      "General fitness and everyday nutrition guidance for people with PCOD/PCOS, alongside care from qualified healthcare professionals.",
    category: "Management",
    tags: ["Women's Wellness", "Lifestyle Support"],
    row: 3,
    iconType: "sparkles",
  },
  {
    id: "blood-pressure",
    title: "Blood Pressure Lifestyle Support",
    subtitle:
      "General activity and lifestyle guidance for people monitoring blood pressure, in coordination with their healthcare provider.",
    category: "Management",
    tags: ["Cardiovascular Care", "Daily Habit Tracking"],
    row: 3,
    iconType: "heart",
  },
  {
    id: "thyroid-management",
    title: "Thyroid Lifestyle Support",
    subtitle:
      "General fitness and nutrition guidance for people with thyroid conditions; this service does not assess or adjust thyroid treatment.",
    category: "Management",
    tags: ["Metabolic Care", "Expert Consultation"],
    row: 3,
    colSpan: 2,
    iconType: "butterfly",
  },
  {
    id: "diabetes-management",
    title: "Type 1 & Type 2 Diabetes Lifestyle Support",
    subtitle:
      "General activity and nutrition guidance for people with diabetes, alongside their prescribed medical care and healthcare team.",
    category: "Management",
    tags: ["Chronic Care", "Blood Sugar Monitoring"],
    row: 3,
    iconType: "droplet",
  },
  {
    id: "obesity-management",
    title: "Obesity Lifestyle Support",
    subtitle:
      "Lifestyle coaching around sustainable meals, activity and realistic goals; not a substitute for medical obesity care.",
    category: "Management",
    tags: ["Weight Care", "Long-Term Coaching"],
    row: 3,
    iconType: "scales",
  },

  // ------------------------------------
  // ROW 4: SCHEDULING & SESSION FORMATS
  // ------------------------------------
  {
    id: "weekly-diet-plan",
    title: "Weekly Diet Plan",
    subtitle:
      "Structured weekly nutrition guidance with practical meal swaps and grocery prep alignment.",
    category: "Support",
    tags: ["Weekly Plans", "Meal Structure"],
    row: 4,
    iconType: "utensils",
  },
  {
    id: "daily-live-classes",
    title: "Daily Live & Recorded Classes",
    subtitle:
      "Flexible access to live guided sessions and on-demand recordings so you never miss a workout.",
    category: "Support",
    tags: ["Live Sessions", "On-Demand Library"],
    row: 4,
    iconType: "calendar",
  },
  {
    id: "flexible-timings",
    title: "Flexible Timings",
    subtitle:
      "Schedules built around your day with morning, afternoon, and evening slots to fit busy routines.",
    category: "Support",
    tags: ["Flexible Slots", "Routine Friendly"],
    row: 4,
    iconType: "calendar",
  },
  {
    id: "one-to-one-sessions",
    title: "One-to-One Sessions",
    subtitle:
      "Dedicated personal coaching focused on individual technique, pacing, and accountability.",
    category: "Support",
    tags: ["1-on-1 Coaching", "Personal Attention"],
    row: 4,
    iconType: "users",
  },
  {
    id: "one-to-one-consultation",
    title: "One-to-One Consultations",
    subtitle:
      "Personalized progress reviews and strategy adjustments tailored to your evolving goals.",
    category: "Support",
    tags: ["Progress Reviews", "Tailored Guidance"],
    row: 4,
    iconType: "message",
  },
  {
    id: "group-sessions-support",
    title: "Group Sessions",
    subtitle:
      "Community workouts and support designed to keep energy high and consistency effortless.",
    category: "Support",
    tags: ["Group Workouts", "Peer Motivation"],
    row: 4,
    iconType: "users",
  },

  // ------------------------------------
  // ROW 5: ONGOING SUPPORT & COMMUNITY
  // ------------------------------------
  {
    id: "group-sessions-community",
    title: "Community Check-Ins",
    subtitle:
      "Interactive group wellness check-ins to share wins, stay accountable, and stay motivated.",
    category: "Support",
    tags: ["Community", "Accountability"],
    row: 5,
    iconType: "users",
  },
  {
    id: "whatsapp-call-support",
    title: "24/7 WhatsApp Chat & Call Support",
    subtitle:
      "Direct guidance whenever you need quick answers on meals, workouts, or schedule adjustments.",
    category: "Support",
    tags: ["Direct Support", "Fast Response"],
    row: 5,
    iconType: "message",
  },
  {
    id: "monthly-progress-report",
    title: "Monthly Progress Report & Certificate",
    subtitle:
      "Monthly tracking of key milestones, habit consistency, and completion recognition.",
    category: "Support",
    tags: ["Monthly Tracking", "Milestone Certificate"],
    row: 5,
    iconType: "award",
  },
  {
    id: "exercise-challenges",
    title: "Exercise Activities & Challenges",
    subtitle:
      "Engaging fitness challenges that build momentum and make daily movement rewarding.",
    category: "Support",
    tags: ["Active Challenges", "Habit Building"],
    row: 5,
    iconType: "flame",
  },
  {
    id: "weekend-special-programs",
    title: "Weekend Special Programs",
    subtitle:
      "Special weekend wellness sessions focused on recovery, mobility, and mindful reset.",
    category: "Support",
    tags: ["Weekend Specials", "Recovery & Reset"],
    row: 5,
    iconType: "sparkles",
  },
  {
    id: "overall-fitness-support",
    title: "Overall Fitness & Wellness Support",
    subtitle:
      "Comprehensive fitness programs uniting movement, nutrition, and sustainable lifestyle care.",
    category: "Support",
    tags: ["Full-Spectrum Care", "Long-Term Health"],
    row: 5,
    iconType: "heart",
  },
];

/* =========================================================
   HELPER FUNCTIONS
========================================================= */

export const getWellnessServices = (
  category: ServiceCategory = "All Plans",
  limit?: number
): WellnessService[] => {
  const filteredServices =
    category === "All Plans"
      ? WELLNESS_SERVICES
      : WELLNESS_SERVICES.filter(
          (service) => service.category === category
        );

  return typeof limit === "number"
    ? filteredServices.slice(0, limit)
    : filteredServices;
};
