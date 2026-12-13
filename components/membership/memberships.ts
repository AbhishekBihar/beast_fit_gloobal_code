export interface MembershipPlan {
  id: string;
  slug: string;
  name: string;
  price: string;
  amountInPaise: number;
  billingCycle: string;
  badge?: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
}

export const membershipPlans: MembershipPlan[] = [
  {
    id: "starter",
    slug: "starter",
    name: "Monthly Plan",
    price: "₹1",
    amountInPaise: 100,
    billingCycle: "/ month*",
    features: [
      "Personalized workout guidance",
      "Live & Recorded workout sessions",
      "Dietitian guidance",
      "Monthly progress report",
      "Goal-based fitness recommendations",
      "24/7 WhatsApp Support",
    ],
    ctaLabel: "Start My Fitness Journey",
  },
  {
    id: "transformation",
    slug: "transformation",
    name: "Quarterly Plan",
    price: "₹9,975",
    amountInPaise: 997500,
    billingCycle: "/ 3 months*",
    badge: "POPULAR",
    highlighted: true,
    features: [
      "Personalized workout guidance",
      "Live & Recorded workout sessions",
      "Dietitian guidance",
      "Monthly progress report",
      "Goal-based fitness recommendations",
      "24/7 WhatsApp Support",
    ],
    ctaLabel: "Start My 3-Month Transformation",
  },
  {
    id: "half-yearly",
    slug: "half-yearly",
    name: "Half Yearly Plan",
    price: "₹17,999",
    amountInPaise: 1799900,
    billingCycle: "/ 6 months*",
    features: [
      "Personalized workout guidance",
      "Live & Recorded workout sessions",
      "Dietitian guidance",
      "Monthly progress report",
      "Goal-based fitness recommendations",
      "24/7 WhatsApp Support",
    ],
    ctaLabel: "Start My 6-Month Transformation",
  },
  {
    id: "yearly",
    slug: "yearly",
    name: "Yearly Plan",
    price: "₹25,999",
    amountInPaise: 2599900,
    billingCycle: "/ 12 months*",
    badge: "POPULAR",
    highlighted: true,
    features: [
      "Personalized workout guidance",
      "Live & Recorded workout sessions",
      "Dietitian guidance",
      "Monthly progress report",
      "Goal-based fitness recommendations",
      "24/7 WhatsApp Support",
    ],
    ctaLabel: "Start My 12-Month Transformation",
  },
  {
    id: "personal-coaching",
    slug: "personal-coaching",
    name: "Personal Coaching",
    price: "₹18,999",
    amountInPaise: 1899900,
    billingCycle: "/ month*",
    features: [
      "Dedicated 1-on-1 Personal Coach Support",
      "12 Personalized Live Sessions Per Month",
      "Expert Dietitian Support & Diet Planning",
      "Doctor & Healthcare Team Guidance",
      "Customized Workout & Nutrition Plans",
      "Regular Health & Fitness Monitoring",
      "Personalized Diet Plan Updates",
      "Priority Session Booking",
      "Monthly Progress & Health Review",
      "24/7 WhatsApp Support",
    ],
    ctaLabel: "Get My Personal Coach",
  },
];

export function getMembershipPlanBySlug(slug: string): MembershipPlan | undefined {
  return membershipPlans.find((plan) => plan.slug === slug);
}