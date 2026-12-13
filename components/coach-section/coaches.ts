export interface Coach {
  id: string;
  slug: string;
  name: string;
  level: string;
  role: string;
  experience: string;
  image: string;
  bio: string;
  specialties: string[];
  achievements: string[];
  certifications: string[];
}

export const coachesData: Coach[] = [
  {
    id: "1",
    slug: "rahul-verma",
    name: "Rahul Verma",
    level: "National Level",
    role: "Head Strength & Conditioning Coach",
    experience: "8+ Years",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ84iDPjIKYYzVLvDMbEWokGr1ujy4LUJYUeu9hp019ObaZGq59qScfcI&s=10",
    bio: "Rahul is a National Level strength athlete dedicated to building sustainable functional strength, athletic conditioning, and injury-resilient physiques through science-backed progressive overload.",
    specialties: ["Strength & Hypertrophy", "Athletic Conditioning", "Body Recomposition"],
    achievements: [
      "Gold Medalist – National Powerlifting Championship",
      "Transformed 350+ clients across strength and fat-loss programs",
    ],
    certifications: ["CSCS Certified", "ACE Certified Personal Trainer"],
  },
  {
    id: "2",
    slug: "ananya-singh",
    name: "Ananya Singh",
    level: "State Level",
    role: "Mobility & Functional Movement Specialist",
    experience: "6+ Years",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp-LpaYqpJ3LTno9Fe2_O7epZp25WoDISWDM3j6ShbIolOeaQEVe091DAR&s=10",
    bio: "Ananya blends competitive athletics with mindful movement mechanics, helping everyday professionals eliminate stiffness, improve posture, and build lean endurance.",
    specialties: ["Mobility & Flexibility", "Core Stability", "Endurance Training"],
    achievements: [
      "2x State Level Track & Athletics Finalist",
      "Lead Rehabilitation & Mobility Workshop Instructor",
    ],
    certifications: ["NASM Corrective Exercise Specialist", "RYT-200 Yoga Alliance"],
  },
  {
    id: "3",
    slug: "karan-mehta",
    name: "Karan Mehta",
    level: "National Level",
    role: "Performance & Calisthenics Coach",
    experience: "9+ Years",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXWdZP3-AChrt84jF8CBC3zmXW3IGjlz05-moI2byMMQ&s",
    bio: "Karan specializes in high-output metabolic conditioning and bodyweight mastery, designing high-energy training blocks tailored to busy schedules.",
    specialties: ["Calisthenics", "HIIT & Metabolic Conditioning", "Athletic Agility"],
    achievements: [
      "National Level Gymnastics & Calisthenics Competitor",
      "Featured Fitness Mentor for Corporate Wellness Summits",
    ],
    certifications: ["ISSA Master Trainer", "Precision Nutrition Level 1"],
  },
  {
    id: "4",
    slug: "priya-singh",
    name: "Priya Singh",
    level: "International Level",
    role: "Elite Transformation & Nutrition Coach",
    experience: "10+ Years",
    image: "/images/coaches/priya-singh.jpg",
    bio: "Representing India on international stages, Priya brings world-class discipline and holistic nutrition coaching to guide complete lifestyle and physique transformations.",
    specialties: ["Contest & Stage Prep", "Macro & Sports Nutrition", "Women's Strength"],
    achievements: [
      "International Fitness & Physique Medalist",
      "Coached 15+ competitive athletes to podium finishes",
    ],
    certifications: ["ISSN Sports Nutritionist", "ACE Health Coach"],
  },
];

export function getCoachBySlug(slug: string): Coach | undefined {
  return coachesData.find((coach) => coach.slug === slug);
}