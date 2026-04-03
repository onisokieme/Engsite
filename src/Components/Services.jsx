import React from "react";
import { Link } from "react-router-dom";

const SERVICES = [
  {
    id: "industrial",
    title: "Industrial Engineering",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1600",
  },
  {
    id: "construction",
    title: "Construction Management",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600",
  },
  {
    id: "mechanical",
    title: "Mechanical Systems",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600",
  },
  {
    id: "energy",
    title: "Energy Solutions",
    image: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=1600",
  },
];

function ServiceCard({ service }) {
  return (
    <div className="group relative overflow-hidden shadow-md flex flex-col transition-transform duration-500 hover:-translate-y-2 hover:shadow-xl">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-[#1f3c88]/70 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
          <span className="text-white text-lg tracking-wide">
            Explore Service
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 bg-white">
        <h3 className="text-xl font-light text-[#1f3c88] mb-2">
          {service.title}
        </h3>

        <Link
          to={`/services/${service.id}`}
          className="inline-block text-[#1f3c88] font-semibold border-b border-[#1f3c88] hover:text-red-600 hover:border-red-600 transition"
        >
          Learn more →
        </Link>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section
      className="relative w-full bg-white py-32"
      aria-labelledby="services-heading"
    >
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-6 text-center mb-20">
        <h2
          id="services-heading"
          className="text-4xl font-light text-[#1f3c88] mb-6"
        >
          OUR SERVICES
        </h2>

        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Delivering excellence in engineering, construction, and mechanical
          services, we provide precision-driven solutions for efficiency,
          performance, and long-term impact.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}