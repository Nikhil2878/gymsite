import { motion } from "framer-motion";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Mail,
} from "lucide-react";

const Contact = () => {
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

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Contact <span className="text-primary">Us</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Get in touch with us directly. We’re always happy to help you start your fitness journey.
          </p>
        </motion.div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Phone */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10
            rounded-2xl p-6 text-center"
          >
            <Phone className="mx-auto mb-4 text-primary text-white" size={32} />
            <h3 className="font-semibold text-lg mb-2 text-white">Call Us</h3>
            <p className="text-gray-400">+91 9575273178</p>
            <a
              href="tel:+919575273178"
              className="mt-4 inline-block px-6 py-2 rounded-full font-semibold
              bg-gradient-to-r from-green-500 to-emerald-600 text-black
              hover:shadow-[0_0_25px_rgba(34,197,94,0.6)] transition"
            >
              Call Now
            </a>
          </motion.div>

          {/* WhatsApp */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-white bg-white/5 backdrop-blur-xl border border-white/10
            rounded-2xl p-6 text-center"
          >
            <MessageCircle className="mx-auto mb-4 text-primary" size={32} />
            <h3 className="font-semibold text-lg mb-2">WhatsApp</h3>
            <p className="text-gray-400">Chat with us instantly</p>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block px-6 py-2 rounded-full font-semibold
              bg-gradient-to-r from-green-500 to-emerald-600 text-black
              hover:shadow-[0_0_25px_rgba(34,197,94,0.6)] transition"
            >
              WhatsApp
            </a>
          </motion.div>

          {/* Address */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-white bg-white/5 backdrop-blur-xl border border-white/10
            rounded-2xl p-6 text-center"
          >
            <MapPin className="mx-auto mb-4 text-primary" size={32} />
            <h3 className="font-semibold text-lg mb-2">Visit Us</h3>
            <p className="text-gray-400">
              Bahubali Gym,<br />
              Gwalior, Madhya Pradesh
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=bahubaligym"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block px-6 py-2 rounded-full font-semibold
              bg-gradient-to-r from-green-500 to-emerald-600 text-black
              hover:shadow-[0_0_25px_rgba(34,197,94,0.6)] transition"
            >
              Get Directions
            </a>
          </motion.div>

          {/* Timings */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-white bg-white/5 backdrop-blur-xl border border-white/10
            rounded-2xl p-6 text-center"
          >
            <Clock className="mx-auto mb-4 text-primary" size={32} />
            <h3 className="font-semibold text-lg mb-2">Timings</h3>
            <p className="text-gray-400">
              Morning: 5:00 AM – 11:00 AM<br />
              Evening: 4:00 PM – 10:00 PM
            </p>
          </motion.div>

          {/* Email */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-white bg-white/5 backdrop-blur-xl border border-white/10
            rounded-2xl p-6 text-center"
          >
            <Mail className="mx-auto mb-4 text-primary" size={32} />
            <h3 className="font-semibold text-lg mb-2">Email</h3>
            <p className="text-gray-400">bahubalinext@email.com</p>
            <a
              href="mailto:gymfit@email.com"
              className="mt-4 inline-block px-6 py-2 rounded-full font-semibold
              bg-gradient-to-r from-green-500 to-emerald-600 text-black
              hover:shadow-[0_0_25px_rgba(34,197,94,0.6)] transition"
            >
              Send Email
            </a>
          </motion.div>
          {/* Timings */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-white bg-white/5 backdrop-blur-xl border border-white/10
            rounded-2xl p-6 text-center"
          >
            <Clock className="mx-auto mb-4 text-primary" size={32} />
            <h3 className="font-semibold text-lg mb-2">Timings</h3>
            <p className="text-gray-400">
              Morning: 5:00 AM – 11:00 AM<br />
              Evening: 4:00 PM – 10:00 PM
            </p>
          </motion.div>


        </div>



        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="text-2xl font-bold mb-4 text-white">
            Ready to start your fitness journey?
          </h3>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a
              href="tel:+919575273178"
              className="px-8 py-3 rounded-full font-semibold text-black
              bg-gradient-to-r from-green-500 to-emerald-600
              hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition"
            >
              Call Now
            </a>
            <a
              href="https://wa.me/919575273178"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full font-semibold text-black
              bg-gradient-to-r from-green-500 to-emerald-600
              hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition"
            >
              WhatsApp
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
