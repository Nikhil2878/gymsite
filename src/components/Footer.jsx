import { motion } from "framer-motion";
import { Facebook, Instagram,MessageCircleMore, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-[#0a0a0a] border-t border-white/10 overflow-hidden">

      {/* Glow Effects */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 blur-[160px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/20 blur-[160px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-4">
 <div
        className="absolute inset-0 
        bg-[radial-gradient(circle,_rgba(34,197,94,0.08)_1px,_transparent_1px)]
        [background-size:22px_22px]"
      />
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl text-white font-extrabold text-primary tracking-wide">
            Bahubali<span className="text-white"> Next</span>
          </h2>
          <p className="text-gray-400 mt-4 leading-relaxed">
            Transform your body with modern equipment, certified trainers,
            and flexible membership plans.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h3 className="font-semibold mb-5 uppercase tracking-wider text-sm text-white">
            Quick Links
          </h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            {["Home", "Plans", "Contact", "Location"].map((item) => (
              <li
                key={item}
                className="group relative w-fit cursor-pointer hover:text-primary transition"
              >
                {item}
                <span
                  className="absolute left-0 -bottom-1 h-[2px] w-0 
                  bg-gradient-to-r from-green-400 to-emerald-600
                  group-hover:w-full transition-all duration-300"
                />
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="font-semibold mb-5 uppercase tracking-wider text-sm text-white">
            Contact
          </h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li>📞 +91 95752 73178</li>
            <li>📧 bahubalinext@email.com</li>
            <li>📍 Gwalior, Madhya Pradesh</li>
          </ul>
        </motion.div>

        {/* Social */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="font-semibold mb-5 uppercase tracking-wider text-sm text-white">
            Follow Us
          </h3>

          <div className="flex gap-4">
            {[
              { icon: <Facebook />, label: "Facebook" },
              { icon: <Instagram />, label: "Instagram" },
              { icon: <MessageCircleMore />, label: "WhatsApp" },
              { icon: <Youtube />, label: "Youtube" },
              
            ].map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                className="group w-11 h-11 flex items-center justify-center rounded-full
                bg-white/5 border border-white/10
                hover:bg-primary hover:border-primary
                hover:shadow-[0_0_20px_rgba(34,197,94,0.6)]
                transition-all duration-300"
              >
                <span className="text-gray-300 group-hover:text-black transition">
                  {social.icon}
                </span>
              </a>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-white/10 text-center py-5 text-gray-500 text-sm">
        © {new Date().getFullYear()} Bahubali Next Fitness Gym  (Website Developed By Nikhil Rawat). All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
