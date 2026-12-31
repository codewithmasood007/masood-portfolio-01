import {
  Server,
  Database,
  Workflow,
  ShieldCheck,

  ArrowUpRight,
} from "lucide-react";

import { motion } from "framer-motion";

const highlights = [
  {
    number: "01",
    category: "ARCHITECTURE",
    title: "Backend Architecture",
    description:
      "Designing structured backend systems with REST APIs, modular services, and clear separation of responsibilities.",
    technologies: ["Node.js", "Express.js", "REST APIs"],
    icon: Server,
  },
  {
    number: "02",
    category: "DATA ENGINEERING",
    title: "Data & Multi-Tenancy",
    description:
      "Building data-driven applications with store-level isolation, structured database relationships, and efficient data access.",
    technologies: ["MongoDB", "Mongoose", "Redis"],
    icon: Database,
  },
  {
    number: "03",
    category: "PROCESS AUTOMATION",
    title: "Automation & Background Jobs",
    description:
      "Engineering asynchronous workflows, background job processing, and approval-based automation pipelines.",
    technologies: ["BullMQ", "Redis", "Background Jobs"],
    icon: Workflow,
  },
  {
    number: "04",
    category: "ACCESS CONTROL",
    title: "Authentication & Authorization",
    description:
      "Implementing JWT-based authentication, role-based access control, and protected API endpoints.",
    technologies: ["JWT", "RBAC", "Express Middleware"],
    icon: ShieldCheck,
  },
];

function EngineeringHighlights() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="engineering" className="w-full py-20">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="mb-10"
      >
        <div className="flex items-center gap-3 mb-5">
          <motion.span
            initial={{ width: 0 }}
            whileInView={{ width: 32 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-px bg-lime-400"
          />

          <span className="text-xs font-mono tracking-[0.2em] text-lime-400">
            ENGINEERING / 002
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
          Engineering Highlights
          <span className="text-lime-400">.</span>
        </h2>

        <p className="mt-4 max-w-xl text-sm sm:text-base leading-7 text-zinc-400">
          The systems, architecture, and engineering practices behind the
          applications I build.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {highlights.map((item) => {
          const Icon = item.icon;

          return (
            <motion.article
              key={item.number}
              variants={cardVariants}
              whileHover={{
                y: -6,
                transition: { duration: 0.25 },
              }}
              className="group border border-zinc-800 bg-[#101014] rounded-xl p-5 sm:p-6 hover:border-lime-400/50 hover:shadow-[0_8px_35px_rgba(163,230,53,0.07)] transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-xs font-mono text-zinc-600">
                  {item.number} / {item.category}
                </span>

                <motion.div
                  whileHover={{ rotate: 12, scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Icon size={21} className="text-lime-400" strokeWidth={1.6} />
                </motion.div>
              </div>

              <h3 className="text-lg font-semibold text-zinc-100">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-zinc-400">
                {item.description}
              </p>

              <div className="mt-6 pt-5 border-t border-zinc-800 flex flex-wrap gap-2">
                {item.technologies.map((technology, index) => (
                  <motion.span
                    key={technology}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.08,
                      duration: 0.3,
                    }}
                    className="px-2.5 py-1 text-[10px] font-mono text-zinc-400 border border-zinc-800 rounded hover:border-lime-400/40 hover:text-lime-400 transition-colors"
                  >
                    {technology}
                  </motion.span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mt-6 flex items-center justify-between text-[10px] font-mono tracking-wider text-zinc-600"
      >
        <span>BACKEND / SYSTEMS / ENGINEERING</span>
        <span className="text-lime-400">04 CAPABILITIES</span>
      </motion.div>
      <div className="mt-10 pt-6 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-5">
        <p className="text-xs font-mono text-zinc-500">
          CONNECT / FIND ME ONLINE
        </p>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/codewithmasood007"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-sm text-zinc-400 hover:text-lime-400 transition-colors"
          >
            
            GitHub
            <ArrowUpRight size={14} />
          </a>

          <a
            href="https://www.linkedin.com/in/masood-ahmad-48055b339?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-sm text-zinc-400 hover:text-lime-400 transition-colors"
          >
           
            LinkedIn
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default EngineeringHighlights;
