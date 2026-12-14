import { motion } from "framer-motion";
import { FaGithub, FaRocket, FaBoxes, FaBrain, FaSearch } from "react-icons/fa";

const projects = [
  {
    title: "Inventory Tracking System",
    description:
      "A full-stack inventory management system with authentication, product management, stock monitoring, and dashboard analytics.",
    Icon: FaBoxes,
    accent: "from-cyan-400/25 text-cyan-300",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/rkm838283/NITC_Inventory_Management_System",
    demo: "https://nitc-inventory.onrender.com",
  },
  {
    title: "Brain Tumor Detection",
    description:
      "AI-based brain tumor detection system using CNN models for MRI image classification with high accuracy.",
    Icon: FaBrain,
    accent: "from-violet-400/25 text-violet-300",
    technologies: ["Python", "TensorFlow", "CNN", "OpenCV"],
    github: "https://github.com/rkm838283/Brain-Tumor-Detection",
    demo: "https://brain-tumor-detection-qgax.onrender.com",
  },
  {
    title: "ResearchIQ",
    description: "Explore ResearchIQ and try its research tools in the live app.",
    Icon: FaSearch,
    accent: "from-emerald-400/25 text-emerald-300",
    technologies: [],
    demo: "https://researchiq-1.onrender.com",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section bg-slate-900">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-5xl font-bold">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>

          <div className="w-28 h-1 bg-cyan-400 rounded-full mx-auto mt-5"></div>

          <p className="text-gray-400 mt-6">
            Some of the projects I have built using modern technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-20">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
              className="glass flex flex-col rounded-3xl overflow-hidden"
            >
              <div className={`grid h-40 place-items-center bg-gradient-to-br to-transparent ${project.accent}`}>
                <div className="rounded-full bg-slate-950/40 p-6 ring-1 ring-current/30">
                  <project.Icon size={44} aria-hidden="true" />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-2xl font-bold">{project.title}</h3>

                <p className="text-gray-400 mt-4 leading-7">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-6 mb-8">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.github || project.demo) && (
                  <div className="flex flex-wrap gap-3 mt-auto">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 py-3 rounded-xl transition"
                      >
                        <FaGithub />
                        GitHub
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Live Demo for ${project.title} (opens in a new tab)`}
                        className="group flex-1 min-w-32 flex items-center justify-center gap-2 bg-cyan-400 text-slate-950 font-semibold hover:bg-cyan-300 py-3 rounded-xl transition"
                      >
                        <FaRocket aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
                        Live Demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
