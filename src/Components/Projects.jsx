import React from "react";

export default function Projects() {
  const projects = [
    {
      title: "IMAGINING SUSTAINABLE MOBILITY",
      description: "Creating sustainable and smart urban transportation solutions.",
      image:
        "https://images.unsplash.com/photo-1581091215361-7b59815a3f84?w=1600",
    },
    {
      title: "ACCELERATE THE ENERGY TRANSITION",
      description: "Supporting the shift to renewable and clean energy systems.",
      image:
        "https://images.unsplash.com/photo-1503264116251-35a269479413?w=1600",
    },
    {
      title: "SMART INFRASTRUCTURE SOLUTIONS",
      description: "Designing intelligent infrastructure for modern cities.",
      image:
        "https://images.unsplash.com/photo-1581093455556-6c8a12e4ff11?w=1600",
    },
  ];

  return (
    <section className="w-full bg-[#E5F0F9] py-[6rem]">
      {/* Section header */}
      <div className="max-w-[1140px] mx-auto px-6 text-center mb-12">
        <h2 className="text-[2.75rem] md:text-[3rem] font-bold text-[#1F497D] tracking-wide">
          Our Projects
        </h2>
        <p className="mt-4 text-[#2C3E50] text-base md:text-lg leading-relaxed">
          We actively contribute to transforming infrastructure, mobility, and energy systems worldwide. Here are some of our initiatives.
        </p>
      </div>

      {/* Project panels */}
      <div className="max-w-[1140px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg transition-all duration-500 hover:scale-105"
          >
            {/* Background image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
              style={{ backgroundImage: `url(${project.image})` }}
            ></div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-all"></div>

            {/* Content */}
            <div className="relative z-10 p-6 flex flex-col justify-end h-64">
              <h3 className="text-xl md:text-2xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="mt-2 text-white/90 text-sm md:text-base">
                {project.description}
              </p>
              <button
                aria-label={`Explore ${project.title}`}
                className="mt-4 px-4 py-2 w-10 h-10 border border-white text-white flex items-center justify-center rounded hover:bg-white hover:text-black transition"
              >
                →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}