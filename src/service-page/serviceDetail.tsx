
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Lightbulb,
  Headphones,
  ChevronRight,
  Code2,
} from "lucide-react";
import { services } from "../data";
// Update these import paths if your components are stored elsewhere.
import Testimonials from "../components/sections/Testimonials";
import Footer from "../components/Footer";

const createSlug = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

type ServiceContent = {
  subtitle: string;
  overview: string;
  heroImage: string;
  overviewImage: string;
  offerImage: string;
  features: string[];
  benefits: string[];
  offerDescription: string;
};

const serviceDetails: Record<string, ServiceContent> = {
  "Front-End Web Development": {
    subtitle:
      "Build modern, responsive and high-performing websites with engaging user interfaces and seamless digital experiences.",
    overview:
      "Professional front-end web development focuses on creating the visual and interactive elements of a website. From business websites to dynamic web applications, the goal is to deliver clean layouts, intuitive navigation and reliable functionality. Using modern technologies such as React, JavaScript and Tailwind CSS, each interface is developed with performance, usability and maintainability in mind.",
    heroImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2000&q=85",
    overviewImage:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85",
    offerImage:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=85",
    offerDescription:
      "From responsive page layouts to interactive components, every part of the frontend is developed to provide a consistent experience across devices and browsers.",
    features: [
      "React.js Front-End Development",
      "Modern JavaScript Development",
      "Tailwind CSS Styling",
      "Reusable UI Components",
      "Interactive Website Elements",
      "Cross-Browser Compatibility",
    ],
    benefits: [
      "Clean and maintainable code structure",
      "Improved website usability",
      "Responsive layouts for different screens",
      "Optimized frontend performance",
    ],
  },

  "Full-Stack Web Development": {
    subtitle:
      "Complete web development solutions combining modern frontend experiences, backend functionality and database integration.",
    overview:
      "Full stack web development brings together the frontend, backend and database systems required to build functional web applications. Whether you need a business website, custom web application, user dashboard or WordPress-based platform, the development process focuses on reliable functionality, structured code and scalable architecture.",
    heroImage:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2000&q=85",
    overviewImage:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85",
    offerImage:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85",
    offerDescription:
      "Build a complete digital solution with frontend development, backend APIs, database connectivity, authentication and WordPress customization based on your project requirements.",
    features: [
      "React.js Frontend Development",
      "Node.js & Express.js Backend",
      "MongoDB Database Integration",
      "REST API Development",
      "User Authentication Systems",
      "WordPress Website Development",
    ],
    benefits: [
      "Integrated frontend and backend",
      "Structured database management",
      "Functional and reliable web applications",
      "Flexible solutions for business requirements",
    ],
  },

  "Website Design & UI/UX": {
    subtitle:
      "Create professional website designs with intuitive navigation, thoughtful layouts and user-focused digital experiences.",
    overview:
      "Effective website design is about more than visual appearance. It combines layout, typography, visual hierarchy and user experience to help visitors understand your business and navigate your website easily. The design process focuses on creating a consistent brand presentation and clear user journeys across important website pages.",
    heroImage:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=2000&q=85",
    overviewImage:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=85",
    offerImage:
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=85",
    offerDescription:
      "From website wireframes and visual layouts to typography, spacing and interface elements, every design decision supports usability and a consistent brand identity.",
    features: [
      "Website UI/UX Design",
      "Figma Website Design",
      "Website Wireframing",
      "Modern Layout & Typography",
      "Visual Hierarchy & Branding",
      "User Experience Improvements",
    ],
    benefits: [
      "Professional brand presentation",
      "Clear and intuitive navigation",
      "Consistent visual design",
      "Improved visitor experience",
    ],
  },

  "Responsive Web Design": {
    subtitle:
      "Deliver a consistent website experience across desktops, laptops, tablets and smartphones.",
    overview:
      "Responsive web design ensures that a website adapts to different screen sizes without compromising usability or functionality. A mobile-first approach helps maintain readable content, accessible navigation and properly structured layouts across devices. Each page is designed and tested to provide a smooth browsing experience for visitors.",
    heroImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2000&q=85",
    overviewImage:
      "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=1200&q=85",
    offerImage:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=85",
    offerDescription:
      "Responsive implementation covers flexible layouts, mobile-friendly navigation, properly scaled images and device-specific refinements to support a consistent user experience.",
    features: [
      "Mobile-First Website Design",
      "Flexible Grid & Layout Systems",
      "Responsive Navigation",
      "Tablet & Mobile Optimization",
      "Responsive Image Handling",
      "Cross-Device Testing",
    ],
    benefits: [
      "Consistent experience across devices",
      "Improved mobile usability",
      "Accessible and readable layouts",
      "Better website adaptability",
    ],
  },

  "Digital Marketing & SMM": {
    subtitle:
      "Strengthen your online presence through SEO, social media marketing, Meta Ads and strategic digital campaigns.",
    overview:
      "Digital marketing helps businesses reach relevant audiences, improve online visibility and communicate their products or services effectively. A structured marketing approach combines search engine optimization, social media strategy, paid advertising and performance analysis. Campaigns are planned around business objectives, audience requirements and measurable performance indicators.",
    heroImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=2000&q=85",
    overviewImage:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
    offerImage:
      "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=1200&q=85",
    offerDescription:
      "Marketing activities can include SEO improvements, social media content planning, Meta Ads campaign setup, audience targeting and ongoing performance monitoring.",
    features: [
      "Search Engine Optimization (SEO)",
      "Social Media Marketing",
      "Meta Ads Campaign Management",
      "Audience Research & Targeting",
      "Content Planning & Strategy",
      "Campaign Performance Analysis",
    ],
    benefits: [
      "Improved online brand visibility",
      "More focused audience targeting",
      "Structured marketing campaigns",
      "Performance-based optimization",
    ],
  },
};

const process = [
  {
    number: "01",
    title: "Requirement Analysis",
    description:
      "Understand your business, target audience, project goals and functional requirements.",
  },
  {
    number: "02",
    title: "Planning & Strategy",
    description:
      "Define the project scope, structure, technologies and implementation approach.",
  },
  {
    number: "03",
    title: "Development & Execution",
    description:
      "Build and implement the solution with attention to design, functionality and quality.",
  },
  {
    number: "04",
    title: "Testing & Delivery",
    description:
      "Review the completed work, refine agreed details and prepare the final delivery.",
  },
];

const benefitIcons = [
  ShieldCheck,
  Lightbulb,
  Code2,
  Headphones,
];

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();

  const service = services.find(
    (item) => createSlug(item.title) === slug
  );

  if (!service) {
    return (
      <main className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
        <h1 className="text-4xl font-bold text-gray-900">
          Service Not Found
        </h1>
        <p className="text-gray-500 mt-4">
          The service you are looking for does not exist.
        </p>
        <Link
          to="/"
          className="mt-7 bg-amber-500 hover:bg-amber-600 text-white px-7 py-3 rounded-lg transition-all"
        >
          Back To Home
        </Link>
      </main>
    );
  }

const normalizeTitle = (title: string) =>
  title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]/g, "");

const details = Object.entries(serviceDetails).find(
  ([title]) => normalizeTitle(title) === normalizeTitle(service.title)
)?.[1];
  const Icon = service.icon;

  if (!details) {
    return (
      <main className="min-h-screen flex items-center justify-center px-6">
        <p className="text-gray-600">
          Service content is not available. Please check the service title in data.ts.
        </p>
      </main>
    );
  }

  return (
    <main className="bg-white text-gray-900 overflow-hidden">

      {/* FULL-WIDTH HERO */}
      <section className="relative min-h-[620px] md:min-h-[700px] flex items-center">
        <img
          src={details.heroImage}
          alt={`${service.title} professional service`}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101820]/95 via-[#101820]/80 to-[#101820]/35" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-24">
          <div className="flex items-center gap-2 text-sm text-gray-300 mb-12 flex-wrap">
            <Link to="/" className="hover:text-amber-400 transition-colors">
              Home
            </Link>
            <ChevronRight size={15} />
            <Link to="/#services" className="hover:text-amber-400 transition-colors">
              Services
            </Link>
            <ChevronRight size={15} />
            <span className="text-amber-400">{service.title}</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-400 mb-8">
              <Icon size={32} />
            </div>

            <p className="text-amber-400 uppercase tracking-[3px] font-semibold text-sm">
              Professional Digital Solutions
            </p>

            <h1 className="text-4xl md:text-6xl font-bold text-white mt-5 leading-tight">
              {service.title}
            </h1>

            <p className="text-gray-200 text-lg md:text-xl mt-7 leading-8 max-w-2xl">
              {details.subtitle}
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-600 text-white px-7 py-4 rounded-lg font-semibold transition-all hover:shadow-lg hover:shadow-amber-500/20"
              >
                Start Your Project
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/#services"
                className="inline-flex items-center gap-2 border border-white/40 hover:border-amber-400 text-white px-7 py-4 rounded-lg transition-all"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICE OVERVIEW */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-28">
        <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-amber-600 uppercase tracking-widest text-sm font-semibold">
              Service Overview
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-5 leading-tight">
              Professional {service.title} Solutions
            </h2>

            <p className="text-gray-600 leading-8 mt-7">
              {details.overview}
            </p>

            <div className="mt-8 flex items-start gap-3">
              <CheckCircle2 className="text-amber-500 shrink-0 mt-1" size={22} />
              <span className="font-medium text-gray-700">
                Solutions planned around your project goals and requirements.
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img
              src={details.overviewImage}
              alt={`${service.title} planning and implementation`}
              className="w-full h-[350px] md:h-[460px] object-cover rounded-3xl shadow-xl"
            />
            <div className="absolute -bottom-5 -left-5 bg-amber-500 w-28 h-28 rounded-2xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="bg-gray-50 py-24 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center mb-16">
            <div>
              <p className="text-amber-600 uppercase tracking-widest text-sm font-semibold">
                What We Offer
              </p>

              <h2 className="text-3xl md:text-4xl font-bold mt-5 leading-tight">
                Everything You Need for a Better Digital Experience
              </h2>

              <p className="text-gray-600 leading-8 mt-6">
                {details.offerDescription}
              </p>
            </div>

            <img
              src={details.offerImage}
              alt={`${service.title} features and solutions`}
              className="w-full h-[300px] md:h-[350px] object-cover rounded-3xl shadow-lg"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {details.features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className="bg-white p-7 rounded-2xl border border-gray-100 hover:border-amber-400 hover:shadow-lg transition-all"
              >
                <CheckCircle2 className="text-amber-500" size={27} />
                <h3 className="font-semibold mt-5 text-lg">
                  {feature}
                </h3>
                <p className="text-gray-500 text-sm leading-7 mt-3">
                  Included as part of a structured {service.title.toLowerCase()} solution.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE THIS SERVICE */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-28">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-amber-600 uppercase tracking-widest text-sm font-semibold">
            Why Choose This Service
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-5">
            A Professional Approach Focused on Quality
          </h2>

          <p className="text-gray-500 leading-8 mt-5">
            Every project deserves a thoughtful approach, clear communication
            and attention to detail. The focus is on delivering practical
            solutions that support your business and project objectives.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {details.benefits.map((benefit, index) => {
            const BenefitIcon = benefitIcons[index % benefitIcons.length];

            return (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="p-8 rounded-2xl border border-gray-200 hover:border-amber-400 hover:shadow-lg transition-all"
              >
                <BenefitIcon size={32} className="text-amber-500" />
                <h3 className="font-semibold mt-6 leading-7 text-lg">
                  {benefit}
                </h3>
                <p className="text-gray-500 text-sm leading-7 mt-3">
                  A considered approach designed to support quality,
                  usability and project requirements.
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* OUR WORKFLOW */}
      <section className="bg-[#101820] py-24 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-amber-400 uppercase tracking-widest text-sm font-semibold">
              Our Workflow
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-white mt-5">
              A Clear Process From Planning to Delivery
            </h2>

            <p className="text-gray-400 mt-5 leading-8">
              A structured workflow helps keep your project organized,
              aligned with its objectives and focused on quality at every stage.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {process.map((step) => (
              <div
                key={step.number}
                className="p-7 border border-gray-700 rounded-2xl hover:border-amber-500 transition-all"
              >
                <span className="text-4xl font-bold text-amber-500">
                  {step.number}
                </span>

                <h3 className="text-white text-lg font-semibold mt-6">
                  {step.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7 mt-4">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-amber-600 uppercase tracking-widest text-sm font-semibold">
            Let's Work Together
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mt-5 leading-tight">
            Ready to Get Started With {service.title}?
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto mt-6 leading-8">
            Share your project requirements and let's discuss a suitable
            solution for your business or digital goals.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-lg font-semibold mt-9 transition-all hover:shadow-lg hover:shadow-amber-500/20"
          >
            Discuss Your Project
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      {/* EXISTING TESTIMONIALS SECTION */}
      <Testimonials />

      {/* EXISTING FOOTER */}
      <Footer />

    </main>
  );
}
