import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
const plans = [ { title: "1 Month (Basic)", price: "₹500", features: [ { name: "Gym Access", included: true }, { name: "Cardio Machines", included: false }, { name: "Locker Facility", included: true }, ], popular: false, }, { title: "1 Month (Cardio)", price: "₹700", features: [ { name: "Gym Access", included: true }, { name: "Cardio Machines", included: true }, { name: "Locker Facility", included: true }, ], popular: false, }, { title: "3 Month Membership", price: "₹1200", features: [ { name: "Gym Access", included: true }, { name: "Cardio Machines", included: true }, { name: "Locker Facility", included: true }, ], popular: false, }, { title: "6 Month Membership", price: "₹2500", features: [ { name: "Gym Access", included: true }, { name: "Cardio Machines", included: true }, { name: "Locker Facility", included: true }, ], popular: false, }, { title: "1 Year Membership", price: "₹3500", features: [ { name: "Gym Access", included: true }, { name: "Cardio Machines", included: true }, { name: "Locker Facility", included: true }, { name: "Best Value Plan", included: true }, ], popular: false, }, ];
const duplicatedPlans = [...plans, ...plans]; // seamless loop

const Plans = () => {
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
      <div className="text-center mb-20 relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white">
          Gym <span className="text-primary">Membership Plans</span>
        </h2>
        <p className="mt-4 text-gray-400 max-w-xl mx-auto">
          Explore our plans — simple, affordable, and flexible.
        </p>
      </div>

      {/* AUTO SLIDING CAROUSEL */}
      <div className="relative z-10 overflow-hidden">
        <motion.div
          className="flex gap-8 px-6 cursor-grab"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 25,
            ease: "linear",
          }}
          whileHover={{ animationPlayState: "paused" }}
          drag="x"
          dragConstraints={{ left: -1000, right: 0 }}
          whileTap={{ cursor: "grabbing" }}
        >
          {duplicatedPlans.map((plan, index) => (
            <motion.div
              key={index}
              className={`min-w-[300px] sm:min-w-[340px] lg:min-w-[360px]
              rounded-2xl p-8 text-center backdrop-blur-xl border text-white
              ${
                plan.popular
                  ? "border-primary bg-white/5 shadow-[0_0_40px_rgba(34,197,94,0.4)]"
                  : "border-white/10 bg-white/5"
              }`}
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="text-xl font-bold">{plan.title}</h3>

              <p className="mt-4 text-4xl font-extrabold text-primary">
                {plan.price}
              </p>

              <ul className="mt-6 space-y-3 text-sm">
                {plan.features.map((feature) => (
                  <li
                    key={feature.name}
                    className={`flex items-center justify-center gap-2
                    ${
                      feature.included
                        ? "text-gray-300"
                        : "text-gray-500 line-through"
                    }`}
                  >
                    {feature.included ? (
                      <Check size={16} className="text-primary" />
                    ) : (
                      <X size={16} className="text-red-400" />
                    )}
                    {feature.name}
                  </li>
                ))}
              </ul>

              <button
                className="mt-8 w-full py-3 rounded-full font-semibold
                bg-gradient-to-r from-green-500 to-emerald-600 text-black
                hover:shadow-[0_0_30px_rgba(34,197,94,0.6)]
                transition-all duration-300"
              >
                Choose Plan
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Plans;
