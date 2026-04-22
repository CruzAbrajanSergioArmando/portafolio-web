import { motion } from "framer-motion";
import MathAttractor from "./MathVisualization";

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="section-fullscreen relative py-20">
      {/* Background Math Visualization - Chaos Theory / Lorenz Swarm */}
      <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 opacity-50 pointer-events-none hidden lg:block overflow-visible z-0">
        <MathAttractor size={1000} speed={0.8} />
      </div>

      <div className="container-base flex flex-col md:flex-row items-center gap-12 relative z-10">
        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex-1 text-center md:text-left"
        >
          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Matemáticas Aplicadas + Fullstack Development
          </motion.p>

          {/* Main heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.9] mb-8 tracking-tighter">
            Software <br />
            <span className="text-gradient">Lógico</span>
          </h1>

          {/* Description */}
          <p className="section-lead max-w-lg mb-10 text-gray-300">
            Utilizo sistemas deterministas y lógica matemática para construir 
            experiencias digitales que escalan y sorprenden.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
            <motion.a
              href="#proyectos"
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explorar Proyectos
            </motion.a>
            <motion.a
              href="#contacto"
              className="btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Hablemos
            </motion.a>
          </div>
        </motion.div>

        {/* Profile Image - Integrated without background and with Swarm around */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative flex-shrink-0"
        >
          {/* Subtle glow behind the subject */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-accent/20 blur-[100px] rounded-full pointer-events-none" />
          
          {/* The Subject Image */}
          <div className="relative z-10 w-72 h-72 sm:w-80 sm:h-80 md:w-[450px] md:h-[450px]">
            <img
              src="/profile_new.png"
              alt="Sergio Cruz"
              className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(6,182,212,0.3)]"
              loading="eager"
            />
          </div>

          {/* Floating attractor particles on mobile/tablet */}
          <div className="absolute -bottom-10 -right-10 lg:hidden opacity-40">
            <MathAttractor size={200} speed={0.5} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}