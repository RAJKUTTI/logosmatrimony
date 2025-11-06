// import { useEffect } from "react";
// import Navbar from "@/components/Navbar";
// import { Heart, Share2, ZoomIn } from "lucide-react";
// import AOS from "aos";
// import "aos/dist/aos.css"; // Import AOS CSS

// const images = [
//   { src: "/image1.jpg", title: "Traditional Ceremony", size: "col-span-2 row-span-2" },
//   { src: "/image2.jpg", title: "Engagement", size: "col-span-1 row-span-1" },
//   { src: "/image3.jpg", title: "Haldi Function", size: "col-span-1 row-span-2" },
//   { src: "/mainimage.jpg", title: "Pre-Wedding Shoot", size: "col-span-1 row-span-1" },
//   { src: "/marriage.jpg", title: "Reception", size: "col-span-2 row-span-1" },
//   { src: "/shadow.jpg", title: "Sangeet Night", size: "col-span-1 row-span-1" },
//   { src: "/ring.jpg", title: "Candid Moments", size: "col-span-1 row-span-1" },
//   { src: "/image2.jpg", title: "Family Portrait", size: "col-span-2 row-span-1" },
//   { src: "/lastimage.jpg", title: "Friends Forever", size: "col-span-1 row-span-1" },
// ];

// export default function Gallery() {
//   useEffect(() => {
//     AOS.init({
//       duration: 1000, // Animation duration (in ms)
//       once: true, // Only animate once when the element comes into view
//     });
//   }, []);

//   return (
//     <div className="bg-gray-100 min-h-screen">
//       <Navbar />
//       <div className="max-w-6xl mx-auto px-4 py-12">
//         <h1 className="text-4xl font-bold text-center text-pink-700 mb-10">Photo Gallery</h1>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
//           {images.map((img, i) => (
//             <div
//               key={i}
//               className={`group relative overflow-hidden shadow-md ${img.size}`}
//               data-aos="fade-up" // AOS animation for each image
//               data-aos-delay={i * 100} // Stagger the animations for each image
//             >
//               <img
//                 src={img.src}
//                 alt={img.title}
//                 className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110"
//               />
//               <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/70 to-transparent text-white p-2 text-sm">
//                 {img.title}
//               </div>
//               <div className="absolute top-2 right-2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                 <button className="bg-white p-2 rounded-full shadow hover:bg-pink-100">
//                   <Heart className="text-pink-600 w-5 h-5" />
//                 </button>
//               </div>
//               <div className="absolute bottom-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                 <button className="bg-white p-2 rounded-full shadow hover:bg-gray-100">
//                   <Share2 className="text-gray-600 w-4 h-4" />
//                 </button>
//                 <button className="bg-white p-2 rounded-full shadow hover:bg-gray-100">
//                   <ZoomIn className="text-gray-600 w-4 h-4" />
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }


// import { useEffect } from "react";
// import Navbar from "@/components/Navbar";
// import { Heart, Share2, ZoomIn } from "lucide-react";
// import AOS from "aos";
// import "aos/dist/aos.css"; // Import AOS CSS

// const images = [
//   { src: "/image1.jpg", title: "Traditional Ceremony", size: "col-span-2 row-span-2" },
//   { src: "/image2.jpg", title: "Engagement", size: "col-span-1 row-span-1" },
//   { src: "/image3.jpg", title: "Haldi Function", size: "col-span-1 row-span-2" },
//   { src: "/mainimage.jpg", title: "Pre-Wedding Shoot", size: "col-span-1 row-span-1" },
//   { src: "/marriage.jpg", title: "Reception", size: "col-span-2 row-span-1" },
//   { src: "/shadow.jpg", title: "Sangeet Night", size: "col-span-1 row-span-1" },
//   { src: "/ring.jpg", title: "Candid Moments", size: "col-span-1 row-span-1" },
//   { src: "/image2.jpg", title: "Family Portrait", size: "col-span-2 row-span-1" },
//   { src: "/lastimage.jpg", title: "Friends Forever", size: "col-span-1 row-span-1" },
//   { src: "/image2.jpg", title: "Evening Glam", size: "col-span-1 row-span-1" },
//   { src: "/image5.jpg", title: "Decor Details", size: "col-span-2 row-span-1" },
//   { src: "/image3.jpg", title: "Henna Hands", size: "col-span-1 row-span-2" },
//   { src: "/lastimage.jpg", title: "Groom's Entry", size: "col-span-1 row-span-1" },
//   { src: "/mainimage.jpg", title: "Bridal Moments", size: "col-span-1 row-span-1" },
//   { src: "/ring.jpg", title: "Night Vibes", size: "col-span-2 row-span-1" },
//   { src: "/shadow.jpg", title: "Haldi Laughs", size: "col-span-1 row-span-1" },
//   { src: "/image1.jpg", title: "Ceremony Prep", size: "col-span-1 row-span-1" },
//   { src: "/image4.jpg", title: "Dance Floor", size: "col-span-2 row-span-1" },
//   { src: "/image2.jpg", title: "Candid Clicks", size: "col-span-1 row-span-2" },
//   { src: "/mainimage.jpg", title: "Smiles & Sparkles", size: "col-span-1 row-span-1" },
//   { src: "/ring.jpg", title: "Golden Hour", size: "col-span-1 row-span-1" },
//   { src: "/image1.jpg", title: "Couple Goals", size: "col-span-2 row-span-1" },
//   { src: "/shadow.jpg", title: "Traditional Glam", size: "col-span-1 row-span-2" },
//   { src: "/image19.jpg", title: "Color Splash", size: "col-span-1 row-span-1" },
//   { src: "/image20.jpg", title: "Vintage Vibes", size: "col-span-1 row-span-1" },
//   { src: "/image21.jpg", title: "Family Ties", size: "col-span-2 row-span-1" },
//   { src: "/image22.jpg", title: "Jewelry Closeup", size: "col-span-1 row-span-1" },
//   { src: "/image23.jpg", title: "Laughing Moments", size: "col-span-1 row-span-1" },
//   { src: "/image24.jpg", title: "First Dance", size: "col-span-2 row-span-1" },
//   { src: "/image25.jpg", title: "Flower Shower", size: "col-span-1 row-span-1" },
// ];

// export default function Gallery() {
//   useEffect(() => {
//     AOS.init({
//       duration: 1000,
//       once: true,
//     });
//   }, []);

//   return (
//     <div className="bg-gray-100 min-h-screen">
//       <Navbar />
//       <div className="max-w-6xl mx-auto px-4 py-12">
//         <h1 className="text-4xl font-bold text-center text-pink-700 mb-10">Photo Gallery</h1>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
//           {images.map((img, i) => (
//             <div
//               key={i}
//               className={`group relative overflow-hidden shadow-md ${img.size}`}
//               data-aos="fade-up"
//               data-aos-delay={i * 100}
//             >
//               <img
//                 src={img.src}
//                 alt={img.title}
//                 className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110"
//               />
//               <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/70 to-transparent text-white p-2 text-sm">
//                 {img.title}
//               </div>
//               <div className="absolute top-2 right-2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                 <button className="bg-white p-2 rounded-full shadow hover:bg-pink-100">
//                   <Heart className="text-pink-600 w-5 h-5" />
//                 </button>
//               </div>
//               <div className="absolute bottom-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                 <button className="bg-white p-2 rounded-full shadow hover:bg-gray-100">
//                   <Share2 className="text-gray-600 w-4 h-4" />
//                 </button>
//                 <button className="bg-white p-2 rounded-full shadow hover:bg-gray-100">
//                   <ZoomIn className="text-gray-600 w-4 h-4" />
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { Heart, Share2, ZoomIn } from "lucide-react";

export default function Gallery() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    // Load the saved images from localStorage if any
    const savedImages = localStorage.getItem("adminGalleryImages");
    if (savedImages) {
      setImages(JSON.parse(savedImages));
    }
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center text-pink-700 mb-10">Gallery</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {images.length > 0 ? (
            images.map((img, i) => (
              <div key={i} className={`group relative overflow-hidden shadow-md ${img.size}`}>
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110"
                />

                {/* Title Overlay */}
                <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/70 to-transparent p-2 text-sm">
                  {img.title}
                </div>

                {/* Icons */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-white p-2 rounded-full shadow hover:bg-pink-100">
                    <Heart className="text-pink-600 w-5 h-5" />
                  </button>
                </div>
                <div className="absolute bottom-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-white p-2 rounded-full shadow hover:bg-gray-100">
                    <Share2 className="text-gray-600 w-4 h-4" />
                  </button>
                  <button className="bg-white p-2 rounded-full shadow hover:bg-gray-100">
                    <ZoomIn className="text-gray-600 w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-lg">No images available</p>
          )}
        </div>
      </div>
    </div>
  );
}
