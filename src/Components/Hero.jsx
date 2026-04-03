import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col lg:flex-row overflow-hidden bg-white">

      {/* LEFT CONTENT */}
      <div className="w-full lg:w-6/12 flex flex-col justify-center relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
          <h1 className="text-4xl lg:text-6xl font-medium text-[#1f3c88] leading-tight">
            ENGINEERING SOLUTIONS THAT WORK
          </h1>

          <p className="mt-6 text-lg text-gray-700 leading-relaxed max-w-lg">
            <strong>
              Delivering excellence in engineering, construction, and mechanical services,
            </strong>{" "}
            we provide end-to-end solutions in maintenance, project execution, and procurement. With skilled teams and innovative approaches, we ensure every project is efficient, safe, and built to last.
          </p>

          <div className="mt-8">
            <Link
              to="/services"
              className="text-[#1f3c88] font-semibold border-b border-[#1f3c88] hover:text-red-600 hover:border-red-600 transition"
            >
              Our services →
            </Link>
          </div>
        </div>
      </div>

      {/* RIGHT VIDEO PANEL */}
      <div className="w-full lg:w-6/12 relative h-screen">
        {/* Video */}
        <video
          className="w-full h-full object-cover"
          src="/3992-176171691_medium.mp4" // replace with your video path
          autoPlay
          loop
          muted
          playsInline
        >
          Your browser does not support the video tag.
        </video>

        {/* Dark overlay to make text readable */}
        <div className="absolute inset-0 bg-black opacity-20"></div>

        {/* Decorative black vertical bar */}
        <div className="absolute top-1/2 left-0 w-[20px] h-[60px] bg-black -translate-x-1/2 -translate-y-1/2"></div>
      </div>

    </section>
  );
}