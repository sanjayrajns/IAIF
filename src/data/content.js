/* ─────────────────────────────────────────────
   IAIF — Centralized Content Store
   Single source of truth for all site copy.
   ───────────────────────────────────────────── */

export const siteConfig = {
  name: "IAIF",
  fullName: "Industry-Academia Interaction Forum",
  tagline: "Bridging Industry & Academia for a Self-Reliant Bharat",
  description:
    "A collective of distinguished professionals volunteering their expertise to bridge the gap between academic curricula and industrial expectations — building an industry-ready, nation-ready workforce.",
  address: {
    line1: "House of Hiranandani Hebbal",
    line2: "Kodigehalli Main Road",
    line3: "Devinagar, Bengaluru - 560094",
    country: "India",
  },
  contact: {
    email: "contact@iaif.org",
    phone: "+91 98765 43210",
  },
  social: {
    whatsapp: "#",
    instagram: "#",
    linkedin: "#",
  },
};

export const navigation = [
  {
    label: "About",
    href: "/about",
    description: "Our mission, values, and the people behind IAIF",
    submenu: [
      { label: "Our Story", href: "/about#story" },
      { label: "Mission & Vision", href: "/about#mission" },
      { label: "Core Values", href: "/about#values" },
      { label: "Leadership", href: "/about#leadership" },
    ],
  },
  {
    label: "Programs",
    href: "/programs",
    description: "Activities designed to bridge the industry-academia gap",
    submenu: [
      { label: "Ideathons", href: "/programs/ideathons" },
      { label: "Hackathons", href: "/programs/hackathons" },
      { label: "Project-Based Learning", href: "/programs/pbl" },
      { label: "Expert Lectures", href: "/programs/expert-lectures" },
      { label: "Faculty Development", href: "/programs/faculty-development" },
      { label: "IAIF Club", href: "/programs/iaif-club" },
    ],
  },
  {
    label: "Impact",
    href: "/impact",
    description: "Measurable outcomes and the communities we serve",
    submenu: [
      { label: "By the Numbers", href: "/impact#stats" },
      { label: "Success Stories", href: "/impact#stories" },
      { label: "Geographic Reach", href: "/impact#reach" },
      { label: "Annual Reports", href: "/impact#reports" },
    ],
  },
  {
    label: "Get Involved",
    href: "/get-involved",
    description: "Multiple ways to contribute to the movement",
    submenu: [
      { label: "Volunteer as Expert", href: "/get-involved#volunteer" },
      { label: "Partner as Institution", href: "/get-involved#partner" },
      { label: "Student Registration", href: "/get-involved#student" },
      { label: "Corporate Partnership", href: "/get-involved#corporate" },
    ],
  },
];

export const hero = {
  headline: "Building the Bridge Between Knowledge & Industry",
  subline:
    "A volunteer-driven movement of distinguished professionals from premier institutions — transforming Bharat's students into an industry-ready, nation-ready workforce.",
  cta1: { label: "Join the Movement", href: "/get-involved" },
  cta2: { label: "See Our Impact", href: "/impact" },
};

export const editorialIntro = {
  quote:
    "While the world's leading economies thrive on a rigorous interaction between industrial capital and intellectual capital, this synergy is still evolving in Bharat. We are here to change that.",
};

export const impactStats = [
  { value: 50000, suffix: "+", label: "Students Impacted" },
  { value: 120, suffix: "+", label: "Partner Institutions" },
  { value: 500, suffix: "+", label: "Industry Experts" },
  { value: 95, suffix: "%", label: "Satisfaction Rate" },
];

export const programs = [
  {
    slug: "ideathons",
    title: "Ideathons",
    shortDesc:
      "Rapid brainstorming sessions where students tackle pressing social and national challenges, fostering 'Bharat-First' problem-solving.",
    fullDesc:
      "Encouraging students to find innovative solutions to social and technical problems facing the end-user in the Bharat's context. Rapid brainstorming sessions where students tackle pressing social and national challenges, fostering a culture of 'Bharat-First' problem-solving.",
    outcome: "1,200+ ideas generated",
    category: "Innovation",
    image: "/images/student-ideathon.png",
  },
  {
    slug: "hackathons",
    title: "Hackathons",
    shortDesc:
      "Intensive coding and hardware sprints where students build functional prototypes under expert mentorship.",
    fullDesc:
      "Our intensive and time-bound coding and hardware sprints challenge students to build functional prototypes under the mentorship of our experts. These events prioritize ethical design and data privacy, ensuring technology serves the common good.",
    outcome: "800+ prototypes built",
    category: "Technology",
    image: "/images/hackathon-program.png",
  },
  {
    slug: "pbl",
    title: "Project-Based Learning",
    shortDesc:
      "Students work on real-world industry problems under joint mentorship of faculty and corporate leaders.",
    fullDesc:
      "Moving beyond the textbook, we help students work on real-world industry problems, acting as external guides for Masters and PhD scholars, and providing industry-relevant projects for undergraduates. A medium-term engagement where students work on live industry problems under the joint mentorship of faculty and corporate leaders.",
    outcome: "350+ industry projects",
    category: "Applied Learning",
    image: "/images/expert-mentoring.png",
  },
  {
    slug: "expert-lectures",
    title: "Expert Lecture Series",
    shortDesc:
      "Regular sessions featuring industry stalwarts who discuss emerging trends, corporate ethics, and professional integrity.",
    fullDesc:
      "Regular sessions featuring industry stalwarts who discuss emerging trends, corporate ethics, and the importance of integrity in professional life. Guest lectures focusing on emerging technologies and social sectors.",
    outcome: "200+ sessions delivered",
    category: "Knowledge",
    image: "/images/faculty-workshop.png",
  },
  {
    slug: "faculty-development",
    title: "Faculty Development",
    shortDesc:
      "Continuous education workshops for faculty members to stay abreast of the latest industrial processes.",
    fullDesc:
      "Continuous education workshops for faculty members to help them stay abreast of the latest industrial processes. Train-the-Trainer (TTT) and Faculty Development Programs (FDP) where industry experts train faculty to create a self-sustaining local loop.",
    outcome: "150+ faculty trained",
    category: "Capacity Building",
    image: "/images/faculty-workshop.png",
  },
  {
    slug: "curriculum-alignment",
    title: "Curriculum Alignment",
    shortDesc:
      "Industry representatives on academic boards ensuring course content is functionally relevant to current job markets.",
    fullDesc:
      "We actively support academic boards by serving as industry representatives to ensure that course content is not just theoretical, but functionally relevant to current job markets. We implement modular micro-credentials — 4-week industry-led modules parallel to the degree.",
    outcome: "40+ curricula reformed",
    category: "Academic Reform",
    image: "/images/expert-mentoring.png",
  },
  {
    slug: "ethics-workshops",
    title: "Nationalism & Ethics Workshops",
    shortDesc:
      "Integrated modules instilling a sense of duty toward the nation and commitment to ethical conduct.",
    fullDesc:
      "Our mentorship emphasizes ethical behaviour and corporate integrity as the foundation of a successful career. Integrated modules that instill a sense of duty toward the nation and a commitment to ethical conduct in the global marketplace.",
    outcome: "3,000+ students mentored",
    category: "Values",
    image: "/images/reading-culture.png",
  },
  {
    slug: "reading-culture",
    title: "Culture of Reading",
    shortDesc:
      "Collaborating with organizations like RBCL and Geeta-Press for promotion of reading, self-study, and personality development.",
    fullDesc:
      "We collaborate with non-profit NGOs, Trusts, and educational initiatives like Rashtriya Book Circulating Library (RBCL), Geeta-Press Gorakhpur, Swayam-NPTEL for promotion of books reading, self-study, and enablement on personality development, Indian civilization and culture, nationalism, science and technical knowledge.",
    outcome: "10,000+ books circulated",
    category: "Knowledge",
    image: "/images/reading-culture.png",
  },
  {
    slug: "iaif-club",
    title: "IAIF Club",
    shortDesc:
      "Campus and community clubs contributing towards Atmanirbhar & Shreshtha Bharat.",
    fullDesc:
      "Form IAIF clubs in university, institute, college, and school campuses and through community centers to help and contribute towards Atmanirbhar & Shreshtha Bharat for Atmanirbharata.",
    outcome: "25+ campus clubs",
    category: "Community",
    image: "/images/student-ideathon.png",
  },
];

export const featuredPrograms = programs.slice(0, 4);

export const coreValues = [
  {
    title: "Volunteerism",
    description:
      "We are driven by a passion to serve and share our experiences, not by profit.",
    icon: "heart",
  },
  {
    title: "Integrity",
    description:
      "We instill high ethical standards and professional honesty in every student and young professional we mentor.",
    icon: "shield",
  },
  {
    title: "Nationalism",
    description:
      "Our goal is a self-sufficient Bharat that leads the global technological and social landscape.",
    icon: "flag",
  },
  {
    title: "Excellence",
    description:
      "Leveraging our background and experiences to provide nothing but the best guidance to achieve industry-ready professional standards.",
    icon: "star",
  },
  {
    title: "Sustainable Development",
    description:
      "Promoting SDGs for Bharat and the world — making industry, society, and human lives better for a better world.",
    icon: "globe",
  },
];

export const stakeholders = {
  students: {
    title: "For Students",
    benefits: [
      {
        title: "Industry Readiness",
        description:
          "Gain the specific technical and soft skills demanded by top-tier MNCs and government bodies.",
      },
      {
        title: "Ethical Foundation",
        description:
          "Develop a character-driven professional identity based on integrity and national pride.",
      },
      {
        title: "Career Guidance",
        description:
          "Direct access to mentors who have 'been there and done that' in premier global roles.",
      },
      {
        title: "Portfolio Building",
        description:
          "Gain hands-on experience with real-world problem-statements, projects and certifications.",
      },
    ],
  },
  institutions: {
    title: "For Academic Institutions",
    benefits: [
      {
        title: "Curriculum Alignment",
        description:
          "Stay updated with the latest industry requirements, tools and technology stacks.",
      },
      {
        title: "Faculty Development",
        description:
          "Specialized workshops and training courses for faculty members to bridge the knowledge-practice gap.",
      },
      {
        title: "Enhanced Employability",
        description:
          "Improve campus placement records through high-impact industry engagements.",
      },
      {
        title: "Research Opportunities",
        description:
          "Open doors for collaborative research and consultancy projects with corporate partners.",
      },
    ],
  },
  experts: {
    title: "For Industry Experts",
    benefits: [
      {
        title: "Giving Back",
        description:
          "A platform to impart your hard-earned knowledge and experience to the next generation.",
      },
      {
        title: "Fresh Perspectives",
        description:
          "Access to the fresh, innovative perspectives of young minds and academic researchers.",
      },
      {
        title: "Nation Building",
        description:
          "Play a tangible role in creating a Samartha Bharat by shaping the next generation.",
      },
      {
        title: "Talent Discovery",
        description:
          "Identify and nurture high-potential talent long before the recruitment season begins.",
      },
    ],
  },
};

export const testimonials = [
  {
    quote:
      "IAIF's hackathon was a turning point in my career. The mentorship from industry experts gave me the confidence and skills I needed to land my dream role at a leading tech company.",
    name: "Priya Sharma",
    role: "Software Engineer, Bengaluru",
    program: "Hackathon Participant",
    image: "/images/testimonial-portrait.png",
  },
  {
    quote:
      "As a faculty member, the Faculty Development Program completely transformed my teaching approach. I now integrate real industry problems into my curriculum.",
    name: "Dr. Rajesh Kumar",
    role: "Professor, Computer Science",
    program: "Faculty Development",
    image: "/images/testimonial-portrait.png",
  },
];

export const reports = [
  {
    title: "Annual Impact Report 2024–25",
    date: "March 2025",
    excerpt:
      "A comprehensive review of IAIF's activities, reach, and measurable outcomes across partner institutions.",
    type: "Annual Report",
  },
  {
    title: "Hackathon Outcomes — National Series",
    date: "January 2025",
    excerpt:
      "Detailed analysis of 800+ prototypes built across 15 cities, with industry adoption metrics.",
    type: "Program Report",
  },
  {
    title: "Faculty Development Impact Study",
    date: "November 2024",
    excerpt:
      "Tracking how industry training for educators translates to improved student outcomes.",
    type: "Research",
  },
  {
    title: "Curriculum Alignment White Paper",
    date: "August 2024",
    excerpt:
      "Framework for integrating micro-credentials and industry modules into existing degree programs.",
    type: "White Paper",
  },
];

export const faq = [
  {
    question: "What is IAIF?",
    answer:
      "IAIF (Industry-Academia Interaction Forum) is a volunteer-driven collective of highly skilled professionals from premier institutions who bridge the gap between academic curricula and industrial expectations in Bharat.",
  },
  {
    question: "Is IAIF a for-profit organization?",
    answer:
      "No. IAIF is driven by volunteerism. Our experts donate their time and expertise. Any funds received are without self-interest and are used exclusively for activities that support students and institutions.",
  },
  {
    question: "How can my institution partner with IAIF?",
    answer:
      "Institutions can partner by reaching out through our contact page. We begin with low-friction guest lectures before moving to Board of Studies involvement for long-term curriculum influence.",
  },
  {
    question: "How does IAIF fund its activities?",
    answer:
      "We explore multiple funding avenues including industry/company CSR funds, NGO partnerships, well-wishers, and government agencies — all compliant and without any strings attached except ethics, integrity, and compliance.",
  },
  {
    question: "Can students from any institution join?",
    answer:
      "Yes. Any student can participate in IAIF activities. We encourage students to form IAIF Clubs on their campuses and register through our platform.",
  },
  {
    question: "What is the IAIF Club?",
    answer:
      "IAIF Clubs are student-led chapters formed in universities, colleges, and community centers to facilitate ongoing industry-academia interaction and contribute towards Atmanirbhar Bharat.",
  },
];

export const mission = {
  mission:
    "To create a common platform where industry experts, faculty, and students converge to align expectations, foster industrial skills, and evolve academic standards. Create a healthy environment for the development of industrial skills and academic courses.",
  vision:
    "To facilitate the transformation of Bharat into an Atmanirbhar (Self-Sufficient) and Samartha (Capable) nation by empowering its greatest asset — the student. Fostering a culture of integrity, nationalism, and technical excellence, we aim to transform every student into a socially responsible, industry-ready leader.",
};

export const aboutStory =
  "We are a collective of highly skilled and experienced professionals from premier institutions, currently holding distinguished positions and accomplished careers in government bodies, academia, and industries including MNCs across the globe. Our mission is born from a simple observation: while the world's leading economies thrive on a rigorous interaction between industrial capital and intellectual capital, this synergy is still evolving in Bharat. We are here to volunteer our expertise to support the upcoming generation, bridging the inherent gap between academic curricula and industrial expectations. We intend not only to support building careers but to build an industry-ready and nation-ready workforce.";

export const executionStrategy = [
  {
    title: "Trust Building",
    description:
      "Start with low-friction guest lectures before moving to Board of Studies involvement to ensure long-term curriculum influence.",
  },
  {
    title: "Policy Integration",
    description:
      "Partner with autonomous colleges and universities to ensure industry activities carry formal academic weight.",
  },
  {
    title: "Hybrid Delivery",
    description:
      "Leverage digital platforms for global experts while maintaining high-impact, hands-on local workshops for skill-building.",
  },
  {
    title: "Nation Building",
    description:
      "Every activity is tied back to the vision of Samartha Bharat, ensuring students see their career growth as national contribution.",
  },
];

export const getInvolved = [
  {
    id: "volunteer",
    title: "Join as a Volunteer Expert",
    description:
      "Are you a professional looking to render your knowledge, experience, and skills for the future generation and towards nation building?",
    cta: "Volunteer Now",
  },
  {
    id: "partner",
    title: "Partner as an Institution",
    description:
      "Want to bring IAIF's expertise to your campus and leverage it for the benefit of students, researchers, and faculty members?",
    cta: "Partner With Us",
  },
  {
    id: "student",
    title: "Student Registration",
    description:
      "Ready to become industry-ready and nation-proud, contributing your bit in the journey to Atmanirbhar & Shreshtha Bharat?",
    cta: "Register Now",
  },
  {
    id: "corporate",
    title: "Corporate Partnership",
    description:
      "Support Bharat's future workforce through CSR-aligned industry engagement programs and talent pipeline development.",
    cta: "Explore Partnership",
  },
];
