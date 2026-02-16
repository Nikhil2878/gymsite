import { FaWhatsapp } from "react-icons/fa";

const WhatsappFloat = () => {
  const phoneNumber = "919575273178"; // change to real number
  const message = "Hi, I want to join the gym 💪";

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[100] group"
    >
      {/* Glow Ring Animation */}
      <span className="absolute inset-0 rounded-full bg-green-500/40 blur-xl animate-ping" />

      {/* Main Button */}
      <div
        className="relative w-14 h-14 flex items-center justify-center 
        rounded-full bg-gradient-to-r from-green-500 to-emerald-600
        shadow-[0_0_30px_rgba(34,197,94,0.7)]
        hover:scale-110 transition-all duration-300"
      >
        <FaWhatsapp size={30} className="text-black" />
      </div>
    </a>
  );
};

export default WhatsappFloat;
