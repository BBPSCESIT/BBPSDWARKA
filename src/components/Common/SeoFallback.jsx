import React from "react";
import { useLocation } from "react-router-dom";
import MetaTags from "./MetaTag.jsx";

const SITE = "https://bbpsdwarka.balbharati.org";

const SEO_ROUTES = {
  "/": {
    title: "Bal Bharati Public School, Dwarka | CBSE School in Delhi",
    description: "Bal Bharati Public School, Sector 12 Dwarka, New Delhi: a co-educational CBSE school from Bal Vatika 1 to Class XII. Explore academics, campus and admissions.",
  },
  "/admissions": {
    title: "Admissions 2027-28 | Bal Bharati Public School, Dwarka",
    description: "How admissions work at Bal Bharati Public School, Dwarka: online registration, document verification, selection, EWS/DG category and fee submission.",
  },
  "/apply-online": {
    title: "Bal Vatika-1 / Pre-School Admission 2027-28 | BBPS Dwarka",
    description: "Bal Vatika-1 (Pre-School) admission 2027-28 at BBPS Dwarka. See the admission criteria, points system, schedule and prospectus, and register online.",
  },
  "/faqs": {
    title: "Admission FAQs 2027-28 | BBPS Dwarka",
    description: "Answers to common questions about Bal Vatika-1 admission 2027-28 at BBPS Dwarka: distance, siblings, document verification and form corrections.",
  },
  "/board-results": {
    title: "CBSE Board Results, Class X & XII | BBPS Dwarka",
    description: "CBSE Class X and XII board results at Bal Bharati Public School, Dwarka, with top scorers and percentages for the 2025-26 session.",
  },
  "/campus-facilities": {
    title: "Campus & Facilities | Bal Bharati Public School, Dwarka",
    description: "Explore the BBPS Dwarka campus: digital classrooms, science labs, ATL and AI Labs, a multiliteracy library, Herbal Garden and Adventure Park.",
  },
  "/school-at-glance": {
    title: "School at a Glance | Bal Bharati Public School, Dwarka",
    description: "Key facts about BBPS Dwarka: founded in 1997, co-educational, Bal Vatika 1 to Class XII, with Science, Commerce and Humanities, 20 sports and 18 clubs.",
  },
  "/mandatory-disclosure": {
    title: "CBSE Mandatory Public Disclosure | BBPS Dwarka",
    description: "CBSE mandatory public disclosure for Bal Bharati Public School, Dwarka: affiliation details, annual reports, financial documents and safety policies.",
  },
  "/awards": {
    title: "School Awards & Rankings | BBPS Dwarka",
    description: "Awards and rankings earned by Bal Bharati Public School, Dwarka, its educators and its students in academics, innovation, sports and the arts.",
  },
  "/academic-calendar": {
    title: "Academic Calendar 2026-27 | BBPS Dwarka",
    description: "BBPS Dwarka academic calendar 2026-27: term dates, holidays, examinations, events and parent-teacher meetings, month by month.",
  },
  "/photo-gallery": {
    title: "Photo Gallery: School Events | BBPS Dwarka",
    description: "Photos from Bal Bharati Public School, Dwarka: carnivals, special assemblies, workshops, summer camps, investiture ceremonies and festivals.",
  },
  "/video-gallery": {
    title: "Video Gallery: School Events | BBPS Dwarka",
    description: "Watch videos from Bal Bharati Public School, Dwarka, including hackathons, sports meets, plays, orientation days and award ceremonies.",
  },
  "/achiever-gallery": {
    title: "Student Achievers Gallery | BBPS Dwarka",
    description: "Meet BBPS Dwarka students who have won medals and awards in taekwondo, rope skipping, gymnastics, writing, science and more.",
  },
  "/message-from-president": {
    title: "Message from the President | BBPS Dwarka",
    description: "A message from the President of the Child Education Society, which was founded in 1944 and runs 26 Bal Bharati institutions, including BBPS Dwarka.",
  },
  "/leadership-governance": {
    title: "Leadership & Governance | BBPS Dwarka",
    description: "Meet the leadership team of Bal Bharati Public School, Dwarka, including the Principal, Vice Principal and Headmistresses.",
  },
  "/our-philosophy-care": {
    title: "Our Philosophy of Care | BBPS Dwarka",
    description: "How BBPS Dwarka keeps every child safe, valued and included, through safety measures, emotional well-being programmes and inclusive learning.",
  },
  "/academic-support-guidance": {
    title: "Academic Support & Guidance | BBPS Dwarka",
    description: "Academic support at BBPS Dwarka: regular assessments and feedback, remedial classes, doubt-clearing sessions, peer learning and mentoring.",
  },
  "/college-career-counseling": {
    title: "College & Career Counselling | BBPS Dwarka",
    description: "Career counselling at BBPS Dwarka helps students identify their strengths, explore career pathways and choose streams and colleges with confidence.",
  },
  "/assessment-policy": {
    title: "Assessment Policy | BBPS Dwarka",
    description: "How BBPS Dwarka assesses students: formative and summative assessments based on CBSE guidelines, with regular feedback to support progress.",
  },
  "/visit-our-campus": {
    title: "Visit Our Campus: Timings | BBPS Dwarka",
    description: "Plan a visit to BBPS Dwarka. See visiting hours from Monday to Saturday, and how to meet the Principal, Vice Principal or Headmistresses.",
  },
  "/transfer-certificate": {
    title: "Download Transfer Certificate | BBPS Dwarka",
    description: "Download a school Transfer Certificate (TC) issued by Bal Bharati Public School, Dwarka, by entering the required details online.",
  },
  "/enquiry-form": {
    title: "Admission Enquiry Form | BBPS Dwarka",
    description: "Send an enquiry to Bal Bharati Public School, Dwarka. Fill in the online form, or reach the school by phone or email with your questions.",
  },
  "/activity-center": {
    title: "Events & Activities | BBPS Dwarka",
    description: "See student life at BBPS Dwarka: reading programmes, art, dance, music, coding and debate, with highlights from recent school events.",
  },
  "/celebrated-alumni": {
    title: "Celebrated Alumni | BBPS Dwarka",
    description: "Alumni of Bal Bharati Public School, Dwarka, share their memories of the school and where their careers have taken them since.",
  },
  "/school-history-legacy": {
    title: "School History & Legacy | Bal Bharati Public School Dwarka",
    description: "Bal Bharati Public School, Dwarka – Explore our rich school history, foundation, legacy, achievements, prestigious recognitions and awards since 1997.",
  },
  "/vision-mission": {
    title: "Vision, Mission & Core Values | Bal Bharati Public School Dwarka, Delhi",
    description: "Vision, mission and core values of Bal Bharati Public School, Sector 12 Dwarka, Delhi, a CBSE school guiding students towards holistic, value-based education.",
  },
  "/accreditation-affiliations": {
    title: "Accreditations & Affiliations | Bal Bharati Public School Dwarka",
    description: "Explore Bal Bharati Public School Dwarka's CBSE affiliation, national and global accreditations, British Council recognition and educational achievements.",
  },
  "/faculty": {
    title: "Expert Faculty & Teachers | Bal Bharati Public School Dwarka",
    description: "Meet the highly qualified faculty at Bal Bharati Public School Dwarka. Discover experienced educators, globally certified teachers and excellence in holistic education.",
  },
  "/curriculum-overview": {
    title: "Academic Philosophy | CBSE Education at BBPS Dwarka",
    description: "Explore BBPS Dwarka's CBSE curriculum, experiential learning, interactive teaching, inclusive education, digital literacy and holistic academic development.",
  },
  "/our-school": {
    title: "Our School | Pre-Primary to Senior Secondary | BBPS Dwarka",
    description: "Explore Pre-Primary to Senior Secondary education at BBPS Dwarka, with experiential learning, AI integration, NEP-aligned curriculum and holistic student development.",
  },
  "/teaching-learning-approach": {
    title: "Teaching & Learning Approach | BBPS Dwarka",
    description: "Discover BBPS Dwarka's innovative teaching approach through experiential learning, interactive classrooms, personalized education and holistic student development.",
  },
  "/why-choose-bbps-dwarka": {
    title: "Why Choose BBPS Dwarka? | Excellence in Education",
    description: "Discover why BBPS Dwarka stands out with quality education, experienced faculty, smart classrooms, sports, life skills and holistic student development.",
  },
  "/entrance-requirements": {
    title: "Entrance Requirements & Assessment Policy | BBPS Dwarka",
    description: "Explore BBPS Dwarka's admission requirements, age criteria, entrance assessments, documents needed and promotion policy for Pre-Primary to Class XII.",
  },
  "/scholarships-financial-aid": {
    title: "Scholarships & Financial Aid | BBPS Dwarka",
    description: "Explore scholarships and financial aid at BBPS Dwarka, including academic excellence awards and sports scholarships for deserving students.",
  },
  "/co-curricular-activities": {
    title: "Co-Curricular Activities & Excellence | BBPS Dwarka",
    description: "Explore co-curricular activities at BBPS Dwarka, including arts, sports, STEAM, sustainability, entrepreneurship and leadership programmes for holistic student development.",
  },
  "/outward-bound": {
    title: "Outward Bound Activities & Educational Tours | BBPS Dwarka",
    description: "Explore outward bound programmes at BBPS Dwarka, featuring educational tours, nature camps, adventure activities and experiential learning for students.",
  },
  "/sports-overview": {
    title: "Sports Infrastructure & Facilities | BBPS Dwarka",
    description: "Explore sports infrastructure at Bal Bharati Public School, Dwarka, featuring modern facilities, expert coaches and diverse sporting activities for students.",
  },
  "/achievers": {
    title: "Student Achievers & Academic Excellence | BBPS Dwarka",
    description: "Explore the achievements of BBPS Dwarka students in academics, sports, innovation and social initiatives. Celebrating excellence and success at Bal Bharati Public School, Dwarka.",
  },
  "/circular": {
    title: "School Circulars & Latest Notices | BBPS Dwarka",
    description: "View and download the latest school circulars, parent notices, important announcements and updates from Bal Bharati Public School, Dwarka, New Delhi.",
  },
  "/contact-details": {
    title: "Contact Us | BBPS Dwarka – Address, Phone & Email",
    description: "Contact Bal Bharati Public School, Dwarka, New Delhi. Find our school address, phone numbers, email ID and Google Maps location for enquiries and directions.",
  },
};

const getDetailMeta = (pathname) => {
  const prefixes = [
    { prefix: "/awards-detail/", label: "Award" },
    { prefix: "/photo-gallery/", label: "Photo Gallery" },
    { prefix: "/video-gallery/", label: "Video Gallery" },
    { prefix: "/achiever-gallery/", label: "Achiever" },
  ];
  for (const { prefix, label } of prefixes) {
    if (pathname.startsWith(prefix)) {
      const rawSlug = pathname.slice(prefix.length).replace(/\/+$/, "");
      if (!rawSlug) return null;
      let decoded = rawSlug;
      try {
        decoded = decodeURIComponent(rawSlug);
      } catch {
        // keep rawSlug
      }
      const readable = decoded.replace(/-/g, " ").replace(/\s+/g, " ").trim();
      return {
        title: `${readable} | BBPS Dwarka`,
        description: `${readable} (${label}) – Bal Bharati Public School, Sector 12 Dwarka, New Delhi.`,
      };
    }
  }
  return null;
};

const SeoFallback = () => {
  const { pathname } = useLocation();
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const meta = SEO_ROUTES[normalized] || getDetailMeta(normalized);

  if (!meta) return null;

  const url = `${SITE}${normalized}`;
  return (
    <MetaTags
      title={meta.title}
      description={meta.description}
      canonicalUrl={url}
      ogType="website"
      ogTitle={meta.title}
      ogDescription={meta.description}
      ogUrl={url}
    />
  );
};

export default SeoFallback;
