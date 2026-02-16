import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const Location = () => {
  return (
    <section className="relative py-28 bg-[#0a0a0a] overflow-hidden">

      {/* Glow Background */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 blur-[160px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/20 blur-[160px] rounded-full" />
 <div
        className="absolute inset-0 
        bg-[radial-gradient(circle,_rgba(34,197,94,0.08)_1px,_transparent_1px)]
        [background-size:22px_22px]"
      />
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center mb-14 relative z-10"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold text-white">
          Our <span className="text-primary text-white">Location</span>
        </h2>
        <p className="mt-4 text-gray-400 max-w-xl mx-auto">
          Visit us and start your fitness journey today.
        </p>
      </motion.div>

      {/* Map Container */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-5xl mx-auto px-6"
      >
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-6">

          {/* Google Map */}
          <iframe
            className="w-full h-[400px] rounded-xl"
            src="https://www.google.com/maps?q=bahubaligym&output=embed"
            loading="lazy"
          ></iframe>

          {/* Button */}
          <div className="flex justify-center mt-8">
            <a
              href="https://www.google.com/maps/search/?api=1&query=bahubaligym"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-black
              bg-gradient-to-r from-green-500 to-emerald-600
              hover:scale-105 hover:shadow-[0_0_30px_rgba(34,197,94,0.6)]
              transition-all duration-300"
            >
              <MapPin size={18} />
              Get Exact Location
            </a>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default Location;
