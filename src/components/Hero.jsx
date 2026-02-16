import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import GymImage from "../assets/gym-hero.png";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-[#0a0a0a] text-white overflow-hidden flex items-center">

      {/* Dotted Background */}
      <div
        className="absolute inset-0 
        bg-[radial-gradient(circle,_rgba(34,197,94,0.08)_1px,_transparent_1px)]
        [background-size:22px_22px]"
      />

      {/* Neon Glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/30 blur-[150px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/20 blur-[150px] rounded-full" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-28 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
            Train Hard.
            <br />
            <span className="bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">
              Transform Your Body
            </span>
          </h1>

          <p className="mt-6 text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
            Modern equipment • Certified trainers • Personalized workout plans.
            Start your fitness journey today.
          </p>

          {/* CTA BUTTONS (FIXED) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 sm:gap-6
                       w-full sm:w-auto justify-center md:justify-start"
          >
            <Link to="/plans" className="w-full sm:w-auto">
              <button
                className="w-full sm:w-auto min-w-[180px]
                flex items-center justify-center gap-2
                px-8 py-3 rounded-full font-semibold
                bg-gradient-to-r from-green-500 to-emerald-600
                hover:scale-105 hover:shadow-[0_0_30px_rgba(34,197,94,0.6)]
                transition-all duration-300"
              >
                View Plans
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </button>
            </Link>

            <Link to="/contact" className="w-full sm:w-auto">
              <button
                className="w-full sm:w-auto min-w-[180px]
                flex items-center justify-center
                px-8 py-3 rounded-full font-semibold
                border border-green-500 text-green-400
                hover:bg-gradient-to-r from-green-500 to-emerald-600 hover:text-black hover:scale-105 hover:shadow-[0_0_30px_rgba(34,197,94,0.6)]
                transition-all duration-300
                "
              >
                Contact Us
              </button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center"
        >
          <img
            src={GymImage}
            alt="Gym Training"
            className="w-[260px] sm:w-[340px] md:w-[450px]
            drop-shadow-[0_0_60px_rgba(34,197,94,0.45)]"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
