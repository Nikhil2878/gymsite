import { Phone } from "lucide-react";

const CallFloat = () => {
  const phoneNumber = "+919575273178"; // your gym number

  return (
    <a
      href={`tel:${phoneNumber}`}
      className="fixed bottom-24 right-6 z-[100] group"
    >
      {/* Glow Ring */}
      <span className="absolute inset-0 rounded-full bg-blue-500/40 blur-xl animate-ping" />

      {/* Button */}

      <div
        className="relative w-14 h-14 flex items-center justify-center 
        rounded-full bg-gradient-to-r from-green-500 to-emerald-600
        shadow-[0_0_30px_rgba(34,197,94,0.7)]
        hover:scale-110 transition-all duration-300"
      >
        <Phone size={26} className="text-black" />
      </div>

      {/* Tooltip */}
      <span
        className="absolute right-16 top-1/2 -translate-y-1/2
        bg-black text-white text-sm px-3 py-1 rounded
        opacity-0 group-hover:opacity-100 transition whitespace-nowrap"
      >
        Call Now
      </span>
    </a>
  );
};

export default CallFloat;
