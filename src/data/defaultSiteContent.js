import {
  ANSWER_KEYS,
  COMMITTEE_MEMBERS,
  CORE_PILLARS,
  DISTRICTS_REACHED,
  EXECUTIVE_LEADERSHIP,
  GALLERY_ITEMS,
  INSTITUTIONAL_PARTNERS,
  NAV_LINKS,
  NAV_MENU_LINKS,
  NEWS_UPDATES,
  OLYMPIAD_TIERS,
  ORG_INFO,
  PARTNER_WAYS,
  RATAN_AWARDEES,
  RESULTS_2026,
} from "./samitiData.js";

export const DEFAULT_SITE_CONTENT = {
  settings: {
    orgInfo: ORG_INFO,
    navMenuLinks: NAV_MENU_LINKS,
    quickLinks: [
      ...NAV_LINKS,
      { label: "Gallery", href: "#gallery" },
      { label: "Check Status", href: "#student-corner" },
    ].map((link, order) => ({ ...link, order, visible: true })),
  },
  hero: {
    title: "Every Child Deserves A Fair Chance To Learn.",
    description:
      "Sarva Siksha Sewa Samiti works to create educational opportunities for economically disadvantaged and vulnerable children through learning support, talent identification, mentorship and community participation.",
    primaryLabel: "Discover Our Journey",
    secondaryLabel: "View Results & Keys",
    imageUrl: "/images/hero-samiti.webp",
  },
  mission: {
    eyebrow: "About Sarva Siksha Sewa Samiti",
    title: "Empowering Dreams. Transforming Lives.",
    intro:
      "Founded in 2014 in Balrampur, Uttar Pradesh under the leadership of Mr. Shahid Alam, Sarva Siksha Sewa Samiti works on the guiding principle of “सर्व धर्म, सर्व समाज” — beyond religion, caste, or social background.",
    story:
      "Starting with 65 participants in our first Talent Search exam, our movement has grown to 7,373 students and 130 schools across 22 centres in 11 Uttar Pradesh districts, alongside the Shaheed Bhagat Singh Public Library (Parasa Palaideeh, 2019), Maha Shanti Sammelan, मातृभूमि से संवाद, and COVID-19 ration relief.",
    vision:
      "To build an educated, healthy, empowered, and compassionate society where every individual has equal opportunity and access to education, healthcare, and the basic necessities required for a dignified life.",
    missionStatement:
      "To make education, healthcare, and basic necessities accessible to every section of society, and to create new opportunities, dignity, and pathways to self-reliance in the lives of underprivileged and needy people.",
    stats: [
      { value: "30,000+", label: "Students Reached", detail: "Impacted through 50+ educational & social programs since 2014", icon: "GraduationCap", order: 0 },
      { value: "150+", label: "Schools & Colleges", detail: "Connected across urban & rural centres in Uttar Pradesh", icon: "Compass", order: 1 },
      { value: "130", label: "Children Supported", detail: "Provided with free education assistance & mentorship", icon: "Compass", order: 2 },
      { value: "11", label: "Districts Reached", detail: "22 active hubs across Balrampur, Lucknow & neighbouring districts", icon: "MapPin", order: 3 },
    ],
    districts: DISTRICTS_REACHED,
  },
  pillars: CORE_PILLARS.map((pillar, order) => ({ ...pillar, accent: pillar.accent || "cobalt", order, active: true })),
  ratanAwardees: RATAN_AWARDEES,
  olympiad: {
    eyebrow: "State-Level Educational Initiative",
    title: "Uttar Pradesh Talent Olympiad 2026",
    tiers: OLYMPIAD_TIERS,
    intro:
      "Organized by Sarva Siksha Sewa Samiti for Classes 5 to 12 (Hindi & English medium) following an integrated UP Board, CBSE & ICSE approach to identify hidden talent, build confidence, and provide equal opportunities to rural and urban students.",
    primaryLabel: "Result & Answer Key",
    secondaryLabel: "Download Form 2026 (PDF)",
    formPdfUrl: "/uploads/UP_Talent_Olympiad_Form_2026.pdf",
    rewards: [
      "Electric Bike for the Overall Uttar Pradesh State Topper",
      "Cycle for the First-Rank Student of each Class (5th to 12th)",
      "Certificates, Medals, Mementos, School Bags & Educational Gifts",
      "Application Deadline: 22 October 2026 · Examination Date: 22 November 2026",
    ],
  },
  studentCorner: {
    eyebrow: "Student Corner · 2026 Cycle",
    title: "Results & Official Answer Keys",
    description:
      "UP Talent Olympiad 2026 All-Class Answer Key PDF (Released 14 December 2026) is now available for download below alongside regional result groups.",
    publicationNotice:
      "All-Class Answer Key PDF (Classes 5–12) released on 14 December 2026 is ready to download. Group A & B district result lists will activate right here once signed off by Exam Controller Mr. Om Prakash.",
    resultsHeading: "Regional Result Groups (2026)",
    answerKeysHeading: "Class-Wise Answer Keys (Released 14 Dec 2026)",
    results: RESULTS_2026,
    answerKeys: ANSWER_KEYS,
  },
  gallery: GALLERY_ITEMS,
  newsSection: {
    eyebrow: "Press & Recognition",
    title: "News & Media Coverage",
    description:
      "Latest Olympiad notices, 14 December 2026 Answer Key release, and real newspaper cuttings highlighting Sarva Siksha Sewa Samiti across Uttar Pradesh.",
  },
  news: NEWS_UPDATES,
  institutionalPartners: INSTITUTIONAL_PARTNERS,
  partners: PARTNER_WAYS,
  leadership: {
    eyebrow: "Founder & Leadership",
    title: "A Team United By Purpose",
    description:
      "Leadership, examination, mentorship and member roles guiding Sarva Siksha Sewa Samiti transparently across Uttar Pradesh.",
    foundedYear: "2014",
    location: "Balrampur, U.P.",
    executive: EXECUTIVE_LEADERSHIP,
    committee: COMMITTEE_MEMBERS,
  },
  cta: {
    label: "Join Our Mission",
    href: "#contact",
    description: "Sponsor a child, volunteer, donate, or partner with us to expand access to education and opportunity.",
  },
};
