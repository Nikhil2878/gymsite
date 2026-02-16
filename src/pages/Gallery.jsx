// import { motion, AnimatePresence } from "framer-motion";
// import { useState } from "react";
// import { X } from "lucide-react";

// const images = [
//   "/gallery/gym1.png",
//   "/gallery/gym2.png",
//   "/gallery/gym3.png",
//   "/gallery/gym4.png",
//   "/gallery/gym5.png",
//   "/gallery/gym6.png",
// ];

// const Gallery = () => {
//   const [selectedImage, setSelectedImage] = useState(null);

//   return (
//     <section className="relative min-h-screen py-28 bg-[#0a0a0a] overflow-hidden">

//       {/* Glow Background */}
//       <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 blur-[160px] rounded-full" />
//       <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/20 blur-[160px] rounded-full" />
//       <div
//         className="absolute inset-0 
//         bg-[radial-gradient(circle,_rgba(34,197,94,0.08)_1px,_transparent_1px)]
//         [background-size:22px_22px]"
//       />

//       <div className="relative z-10 max-w-7xl mx-auto px-6">

//         {/* Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           className="text-center mb-20"
//         >
//           <h1 className="text-4xl md:text-5xl font-extrabold text-white">
//             Gym <span className="text-primary">Gallery</span>
//           </h1>
//           <p className="mt-4 text-gray-400 max-w-xl mx-auto">
//             Click on any image to view in full size.
//           </p>
//         </motion.div>

//         {/* Gallery Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
//           {images.map((img, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ scale: 1.03 }}
//               onClick={() => setSelectedImage(img)}
//               className="cursor-pointer group relative rounded-2xl overflow-hidden
//               bg-white/5 backdrop-blur-xl border border-white/10"
//             >
//               <img
//                 src={img}
//                 alt={`Gym ${index + 1}`}
//                 className="w-full h-64 object-cover
//                 group-hover:scale-110 transition-transform duration-500"
//               />

//               {/* Hover Overlay */}
//               <div
//                 className="absolute inset-0 bg-black/60 opacity-0 
//                 group-hover:opacity-100 transition duration-300
//                 flex items-center justify-center"
//               >
//                 <span className="text-white font-semibold">View</span>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* FULL IMAGE MODAL */}
//       <AnimatePresence>
//         {selectedImage && (
//           <motion.div
//             className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-lg
//             flex items-center justify-center px-6"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setSelectedImage(null)}
//           >
//             {/* Close Button */}
//             <button
//               onClick={() => setSelectedImage(null)}
//               className="absolute top-6 right-6 text-white
//               hover:text-primary transition"
//             >
//               <X size={32} />
//             </button>

//             {/* Image */}
//             <motion.img
//               src={selectedImage}
//               initial={{ scale: 0.85, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.85, opacity: 0 }}
//               transition={{ duration: 0.4 }}
//               className="max-h-[85vh] max-w-full rounded-xl
//               shadow-[0_0_60px_rgba(34,197,94,0.4)]"
//               onClick={(e) => e.stopPropagation()}
//             />
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// };

// export default Gallery;

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

/* ---- Gallery Data ---- */
const galleryData = [
  { id: 1, src: "/gallery/equipment1.png", category: "Equipment" },
  { id: 2, src: "/gallery/equipment2.png", category: "Equipment" },
  { id: 3, src: "/gallery/workout1.png", category: "Workout" },
  { id: 4, src: "/gallery/workout2.png", category: "Workout" },
  { id: 5, src: "/gallery/trainer1.png", category: "Trainers" },
  { id: 6, src: "/gallery/trainer2.png", category: "Trainers" },
];

const categories = ["All", "Equipment", "Workout", "Trainers"];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryData
      : galleryData.filter((img) => img.category === activeCategory);

  return (
    <section className="relative min-h-screen py-28 bg-[#0a0a0a] overflow-hidden">

      {/* Glow Background */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 blur-[160px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/20 blur-[160px] rounded-full" />
      <div
        className="absolute inset-0 
        bg-[radial-gradient(circle,_rgba(34,197,94,0.08)_1px,_transparent_1px)]
        [background-size:22px_22px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            Gym <span className="text-primary">Gallery</span>
          </h1>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Explore our gym equipment, workouts, and expert trainers.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-14">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 text-white
                ${
                  activeCategory === category
                    ? "bg-gradient-to-r from-green-500 to-emerald-600 text-black shadow-[0_0_25px_rgba(34,197,94,0.6)]"
                    : "border border-primary text-primary hover:bg-primary hover:text-white hover:cursor-pointer"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filteredImages.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelectedImage(img.src)}
              className="group cursor-pointer relative rounded-2xl overflow-hidden
              bg-white/5 backdrop-blur-xl border border-white/10"
            >
              <img
                src={img.src}
                alt="Gym Gallery"
                className="w-full h-64 object-cover
                group-hover:scale-110 transition-transform duration-500"
              />

              {/* Overlay */}
              <div
                className="absolute inset-0 bg-black/60 opacity-0
                group-hover:opacity-100 transition duration-300
                flex items-center justify-center"
              >
                <span className="text-white font-semibold tracking-wide">
                  View Full Image
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur flex items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.img
              src={selectedImage}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="max-h-[85vh] rounded-xl shadow-[0_0_40px_rgba(34,197,94,0.6)]"
            />

            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white
              bg-black/60 p-2 rounded-full hover:bg-primary hover:text-black transition"
            >
              <X size={26} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
