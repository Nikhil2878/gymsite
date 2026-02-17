import { motion } from "framer-motion";
import { Dumbbell, Users, ShieldCheck, Clock } from "lucide-react";
import { NavLink } from "react-router-dom";

const features = [
  {
    icon: <Dumbbell className="text-primary" size={28} />,
    title: "Modern Equipment",
    desc: "Train with high-quality machines, free weights, and functional fitness equipment.",
  },
  {
    icon: <Users className="text-primary" size={28} />,
    title: "Certified Trainers",
    desc: "Our expert trainers guide you with proper form, routines, and motivation.",
  },
  {
    icon: <ShieldCheck className="text-primary" size={28} />,
    title: "Safe & Hygienic",
    desc: "Clean environment, sanitized equipment, and member safety as our priority.",
  },
  {
    icon: <Clock className="text-primary" size={28} />,
    title: "Flexible Timings",
    desc: "Morning and evening batches designed to fit your daily schedule.",
  },
];

const About = () => {
  return (
    <section className="relative min-h-screen bg-[#0a0a0a] text-white overflow-hidden py-28">

      {/* Glow Effects */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 blur-[160px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/20 blur-[160px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
<div
        className="absolute inset-0 
        bg-[radial-gradient(circle,_rgba(34,197,94,0.08)_1px,_transparent_1px)]
        [background-size:22px_22px]"
      />
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold">
            About <span className="text-primary">Bahubali Next</span>
          </h1>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            More than a gym — a place where strength, discipline, and confidence are built.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-6">
              Train Hard. Stay Strong. <span className="text-primary">Live Fit.</span>
            </h2>

            <p className="text-gray-400 leading-relaxed mb-6">
              At <span className="text-white font-semibold">Bahubali Next</span>, we believe fitness is not
              just about lifting weights — it’s about building a healthy lifestyle.
              Whether you are a beginner or an experienced athlete, our gym is designed
              to help you achieve your goals.
            </p>

            <p className="text-gray-400 leading-relaxed">
              We focus on strength training, fat loss, endurance, and overall wellness
              with personalized guidance and a motivating environment.
            </p>
          </motion.div>

          {/* Right Stats / Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-6"
          >
            {features.map((item, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-xl border border-white/10
                rounded-2xl p-6 hover:border-primary transition"
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </motion.div>

        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-20 text-center"
        >
          <p className="text-gray-400 mb-6">
            Ready to start your fitness journey?
          </p>
         
        </motion.div>

      </div>
      <div className="w-full flex justify-center">
       <NavLink to="/contact">
          <button
            className="px-10 py-3 rounded-full font-semibold text-black
            bg-gradient-to-r from-green-500 to-emerald-600
            hover:scale-105 hover:shadow-[0_0_30px_rgba(34,197,94,0.6)]
            transition-all duration-300 hover:cursor-pointer"
          >
            Join Bahubali Next Today
          </button>
          </NavLink>
          </div>
    </section>
  );
};

export default About;
