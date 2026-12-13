export type TeamOverview = {
  badge: string;
  title: string;
  coachCountLabel: string;
  summary: string;
  highlights: readonly string[];
  disciplines: readonly string[];
};

export type Differentiator = {
  title: string;
  description: string;
};

export type AboutUsData = {
  company: {
    name: string;
    tagline: string;
    location: string;
    coverage: readonly string[];
    established: string;
    description: string;
  };

  journey: {
    title: string;
    description: string;
    beliefs: string;
    goal: string;
  };

  teamOverview: TeamOverview;

  transformation: {
    title: string;
    clients: string;
    description: string;
    focus: readonly string[];
    commitment: string;
  };

  focusAreas: readonly string[];

  differentiators: readonly Differentiator[];

  services: {
    personalizedFitnessNutrition: readonly string[];
    trainingPrograms: readonly string[];
    specializedWellness: readonly string[];
    clientSupport: readonly string[];
  };

  globalReach: {
    title: string;
    description: string;
    services: readonly string[];
    coverage: readonly string[];
  };

  missionVision: {
    mission: string;
    vision: string;
  };

  philosophy: {
    title: string;
    description: string;
  };

  closing: {
    brand: string;
    tagline: string;
    message: string;
  };
};

export const aboutUs = {
  company: {
    name: "BEAST FIT GLOBAL",
    tagline: "MOVE STRONG. LIVE LONG.",
    location: "Delhi, India",
    coverage: ["Pan India", "Global"],
    established: "6 December 2026",
    description:
      "Beast Fit Global is a health, fitness and wellness company dedicated to helping individuals achieve healthier, stronger and happier lives. We bring together professional fitness coaching, clinical nutrition and personalized lifestyle guidance to make fitness accessible to everyone, everywhere.",
  },

  journey: {
    title: "Our Journey",
    description:
      "Beast Fit Global was created with a vision to make professional fitness and wellness guidance accessible to people from all walks of life.",
    beliefs:
      "We believe that good health is not just about physical appearance; it is about feeling stronger, living healthier and enjoying a better quality of life.",
    goal:
      "A healthier body, a happier mind and a better lifestyle for everyone.",
  },

  teamOverview: {
    badge: "Experienced Coaching Collective",
    title: "A Team of ~20 Experienced Coaches",
    coachCountLabel: "Approx. 20 Coaches",
    summary:
      "Our coaching team brings together approximately 20 experienced fitness coaches and nutrition specialists who work collaboratively to deliver structured, safe, and sustainable results. Rather than relying on one-size-fits-all plans, our coaches combine practical training experience with individualized support.",
    highlights: [
      "Approx. 20 experienced coaches across fitness & nutrition",
      "Collaborative team support with consistent standards",
      "Tailored programming for diverse fitness levels and goals",
      "Focus on long-term habits over short-term crash routines",
    ],
    disciplines: [
      "Strength & Conditioning",
      "Weight Loss & Muscle Building",
      "Clinical & Therapeutic Nutrition",
      "Functional & Mobility Training",
      "Women's & Special Population Wellness",
      "Lifestyle & Metabolic Health Support",
    ],
  },

  transformation: {
    title: "Where Expertise Meets Transformation",
    clients: "5000+",
    description:
      "With the combined expertise of our ~20 experienced coaches and nutrition professionals, we have helped 5,000+ clients work towards their fitness and wellness goals.",
    focus: [
      "Building confidence",
      "Improving daily habits",
      "Encouraging consistency",
      "Creating healthier lifestyles",
    ],
    commitment:
      "Your transformation is not just our goal; it is our commitment.",
  },

  focusAreas: [
    "Weight Loss & Fat Loss",
    "Healthy Weight Gain",
    "Muscle Building & Strength Development",
    "Special Population Fitness Care",
    "Fertility & Reproductive Wellness",
    "Prenatal & Postnatal Yoga and Exercise",
    "Women's Special Health Support",
    "Menopause & Perimenopause Wellness",
    "Teenage Fitness & Exercise Support",
    "PCOD/PCOS Management Support",
    "Blood Pressure (BP) Management Support",
    "Thyroid Health Support",
    "Type 1 & Type 2 Diabetes Lifestyle Management",
    "Obesity Management",
    "Overall Fitness & Wellness",
  ],

  differentiators: [
    {
      title: "Personalized Approach",
      description:
        "Every individual receives guidance according to their goals, needs and lifestyle.",
    },
    {
      title: "Experienced Coaching Team",
      description:
        "Guided by roughly 20 experienced fitness coaches and nutrition professionals working together.",
    },
    {
      title: "Beyond Physical Fitness",
      description:
        "We focus on physical health, mental well-being and emotional wellness.",
    },
    {
      title: "Stress Management",
      description:
        "We encourage healthier routines, relaxation and better stress management.",
    },
    {
      title: "Lifestyle Transformation",
      description:
        "We help you develop sustainable habits rather than follow temporary fitness trends.",
    },
    {
      title: "Continuous Motivation",
      description:
        "Regular guidance, challenges and progress tracking to keep you motivated.",
    },
  ] satisfies readonly Differentiator[],

  services: {
    personalizedFitnessNutrition: [
      "Customized Diet Plans",
      "Customized Workout Plans",
      "Weight Loss & Weight Gain Programs",
      "Muscle Building Programs",
      "Special Population Care",
      "Weekly Diet Plans",
    ],

    trainingPrograms: [
      "Daily Live Fitness Classes",
      "Recorded Workout Sessions",
      "One-to-One Personal Training",
      "Group Fitness Sessions",
      "Flexible Training Timings",
      "Exciting Exercise Activities & Fitness Challenges",
      "Weekend Special Programs",
    ],

    specializedWellness: [
      "Fertility & Reproductive Wellness",
      "Prenatal & Postnatal Yoga/Exercise",
      "Women's Special Health Support",
      "Menopause & Perimenopause Wellness",
      "Teenage Exercise Support",
      "PCOD/PCOS Support",
      "BP, Thyroid & Diabetes Lifestyle Support",
      "Obesity Management",
      "Overall Fitness & Wellness Support",
    ],

    clientSupport: [
      "24×7 WhatsApp Chat & Call Support",
      "Monthly Progress Reports",
      "Monthly Achievement Certificates",
    ],
  },

  globalReach: {
    title: "Supporting People Across Borders",
    description:
      "Your location should never become a barrier to better health. Beast Fit Global connects individuals with professional fitness and nutrition guidance across India and around the world.",
    services: [
      "Online Coaching",
      "Live Fitness Sessions",
      "Recorded Programs",
      "Personalized Support",
    ],
    coverage: [
      "Pan India",
      "Global Coverage",
      "Online Fitness & Wellness",
    ],
  },

  missionVision: {
    mission:
      "To make professional fitness, nutrition and wellness guidance accessible to everyone and empower individuals to build healthier habits, stronger bodies and happier lives.",

    vision:
      "To become a trusted global health and wellness brand that inspires millions of people to prioritize their health, embrace an active lifestyle and achieve long-term well-being.",
  },

  philosophy: {
    title: "MOVE STRONG. LIVE LONG.",
    description:
      "A healthier life is not built in a day; it is built through consistent movement, mindful nutrition and better daily choices.",
  },

  closing: {
    brand: "BEAST FIT GLOBAL",
    tagline:
      "Empowering Health. Inspiring Transformations. Building Better Lives.",
    message:
      "We don't just focus on helping you look better; we help you feel better, live better and become the healthier version of yourself.",
  },
} satisfies AboutUsData;

export default aboutUs;