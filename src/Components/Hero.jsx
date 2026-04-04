import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col lg:flex-row bg-white overflow-hidden pt-20 lg:pt-0">

      {/* LEFT CONTENT */}
      <div className="w-full lg:w-6/12 flex flex-col justify-center z-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-12 sm:py-16 md:py-20">

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-snug text-black"
          >
            ENGINEERING SOLUTIONS THAT WORK
          </motion.h1>

          {/* Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="mt-6 text-base sm:text-lg text-gray-700 leading-relaxed max-w-lg"
          >
            <strong>
              Delivering excellence in engineering, construction, and mechanical services,
            </strong>{" "}
            we provide end-to-end solutions in maintenance, project execution, and procurement. With skilled teams and innovative approaches, we ensure every project is efficient, safe, and built to last.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="mt-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center"
          >
            <Link
              to="/services"
              className="px-6 py-3 bg-[#e63946] text-white font-medium border border-[#e63946] transition duration-300 hover:bg-[#b71c1c] hover:border-[#b71c1c]"
            >
              Explore Our Services
            </Link>

            <Link
              to="/contact"
              className="text-[#e63946] font-semibold border-b border-[#e63946] hover:text-[#b71c1c] hover:border-[#b71c1c] transition mt-2 sm:mt-0"
            >
              Let’s talk →
            </Link>
          </motion.div>

        </div>
      </div>

      {/* RIGHT VIDEO PANEL */}
      <div className="w-full lg:w-6/12 relative h-64 sm:h-96 lg:h-screen">
        <video
          className="w-full h-full object-cover"
          src="/3992-176171691_medium.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/30 to-transparent"></div>
        <div className="absolute top-1/2 left-0 w-[20px] h-[60px] bg-black -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      {/* Bottom Category Strip */}
      {/* <div className="absolute bottom-6 left-6 md:left-12 flex flex-wrap gap-4 text-sm text-gray-500 z-20">
        <span className="text-[#e63946] font-semibold cursor-pointer">
          Engineering
        </span>
        <span className="hover:text-[#b71c1c] cursor-pointer">
          Construction
        </span>
        <span className="hover:text-[#b71c1c] cursor-pointer">
          Maintenance
        </span>
        <span className="hover:text-[#b71c1c] cursor-pointer">
          Procurement
        </span>
      </div> */}

    </section>
  );
}