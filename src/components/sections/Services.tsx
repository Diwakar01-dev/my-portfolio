
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Section from "../Section";
import { services } from "../../data";

const createSlug = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function Services() {
  return (
    <Section id="services" eyebrow="What I Offer" title="Services">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Link
            key={s.title}
            to={`/services/${createSlug(s.title)}`}
            className="block h-full"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="group relative h-full overflow-hidden rounded-2xl bg-card p-7 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:bg-secondary cursor-pointer"
            >
              {/* Background Decoration */}
              <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-primary/10 transition-transform group-hover:scale-150" />

              {/* Icon */}
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary-dark transition-colors group-hover:bg-primary group-hover:text-secondary dark:text-primary">
                <s.icon size={26} />
              </div>

              {/* Title */}
              <h3 className="relative mt-5 font-display text-xl font-bold text-main transition-colors group-hover:text-white">
                {s.title}
              </h3>

              {/* Description */}
              <p className="relative mt-2 text-sm leading-7 text-muted transition-colors group-hover:text-white/70">
                {s.desc}
              </p>

              {/* Explore Service */}
              <div className="relative mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
                <span>Explore Service</span>

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
 