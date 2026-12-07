
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { projects } from "../data";


export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return (
      <div className="min-h-screen bg-app text-main flex flex-col items-center justify-center px-6">
        <h1 className="text-4xl font-bold">
          Project Not Found
        </h1>

        <Link
          to="/projects"
          className="mt-6 text-primary hover:text-primary-dark"
        >
          ← Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-app text-main py-24 px-6 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">

        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark"
        >
          ← Back to Projects
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-10"
        >
          <p className="text-sm uppercase tracking-[0.35em] text-primary-dark">
            Project Details
          </p>

          <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-5 text-base leading-8 text-muted">
            {project.desc}
          </p>

          {project.image && (
            <img
              src={project.image}
              alt={project.title}
              className="mt-10 w-full rounded-3xl border border-secondary/10 object-cover shadow-xl"
            />
          )}

          <div className="mt-12 space-y-12">

            {project.overview && (
              <section>
                <h2 className="text-2xl font-bold">Project Overview</h2>
                <p className="mt-4 leading-8 text-muted">
                  {project.overview}
                </p>
              </section>
            )}

            {project.tech && (
              <section>
                <h2 className="text-2xl font-bold">Technologies Used</h2>

                <div className="mt-5 flex flex-wrap gap-3">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                        className="group rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-300 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:bg-amber-400/20 hover:text-amber-200 hover:shadow-lg hover:shadow-amber-500/15"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {project.features && (
              <section>
                <h2 className="text-2xl font-bold">Key Features</h2>

                <ul className="mt-5 space-y-3 text-muted">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span className="text-primary">✦</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.challenges && (
              <section>
                <h2 className="text-2xl font-bold">
                  Challenges & Solutions
                </h2>
                <p className="mt-4 leading-8 text-muted">
                  {project.challenges}
                </p>
              </section>
            )}

            {project.outcome && (
              <section>
                <h2 className="text-2xl font-bold">Project Outcome</h2>
                <p className="mt-4 leading-8 text-muted">
                  {project.outcome}
                </p>
              </section>
            )}

            <div className="flex flex-wrap gap-4">
              {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-6 py-3 text-sm font-semibold text-amber-300 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:bg-amber-400/20 hover:text-amber-200 hover:shadow-lg hover:shadow-amber-500/15"
                    >
                      Live Preview
                       <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                         ↗
                       </span>
                     </a>

              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-secondary/20 px-6 py-3 font-semibold text-main transition-all duration-300 hover:-translate-y-1 hover:bg-card hover:shadow-lg hover:shadow-amber-400/30"
                >
                  GitHub Repository ↗
                </a>
              )}
            </div>
            {/* Contact CTA */}
            <Link
             to="/#contact"
             className="group inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-6 py-3 text-sm font-semibold text-amber-300 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:bg-amber-400/20 hover:text-amber-200 hover:shadow-lg hover:shadow-amber-500/15"
            >
            Discuss Your Project
            <span className="transition-transform duration-300 group-hover:translate-x-1">
                 →
            </span>
            </Link>

          </div>
        </motion.div>
      </div>
    </div>
  );
}
