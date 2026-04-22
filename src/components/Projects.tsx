import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "Snake Pro",
      description:
        "Reinterpretación del clásico juego de la serpiente con diseño responsivo y rendimiento eficiente. Desarrollado como proyecto educativo en desarrollo web moderno.",
      link: "https://snake-pro.vercel.app/juego",
      tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      title: "Tienda de Crochet y Amigurumis",
      description:
        "E-commerce especializado en figuras de crochet y amigurumis. Incluye sistema de gestión de inventario, carrito de compras y pasarela de pagos.",
      link: "https://github.com/CruzAbrajanSergioArmando/crochet-store",
      tags: ["Next.js", "Tailwind CSS", "E-commerce"],
    },
  ];

  return (
    <motion.section
      id="proyectos"
      className="section-base"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {/* Section header */}
      <div className="text-center mb-16">
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Proyectos{" "}
          <span className="text-gradient">Destacados</span>
        </motion.h2>
        <motion.p
          className="section-subheading mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Una selección de proyectos que reflejan mi enfoque en código limpio,
          diseño funcional y soluciones escalables.
        </motion.p>
      </div>

      {/* Project grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            link={project.link}
            tags={project.tags}
            index={index}
          />
        ))}
      </div>
    </motion.section>
  );
}