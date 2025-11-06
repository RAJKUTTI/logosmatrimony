// import { useEffect, useState } from "react";
// import { useRouter } from "next/router";
// import Navbar from "@/components/Navbar";
// import { Heart, Share2, ZoomIn } from "lucide-react";

// const initialImages = [
//     { src: "/image1.jpg", title: "Traditional Ceremony", size: "col-span-2 row-span-2" },
//     { src: "/image2.jpg", title: "Engagement", size: "col-span-1 row-span-1" },
//     { src: "/image3.jpg", title: "Haldi Function", size: "col-span-1 row-span-2" },
//     { src: "/mainimage.jpg", title: "Pre-Wedding Shoot", size: "col-span-1 row-span-1" },
//     { src: "/marriage.jpg", title: "Reception", size: "col-span-2 row-span-1" },
//     { src: "/shadow.jpg", title: "Sangeet Night", size: "col-span-1 row-span-1" },
//     { src: "/ring.jpg", title: "Candid Moments", size: "col-span-1 row-span-1" },
//     { src: "/image2.jpg", title: "Family Portrait", size: "col-span-2 row-span-1" },
//     { src: "/lastimage.jpg", title: "Friends Forever", size: "col-span-1 row-span-1" },
//   ];

// export default function AdminGallery() {
//   const [images, setImages] = useState(initialImages);
//   const [editIndex, setEditIndex] = useState(null);
//   const router = useRouter();

//   useEffect(() => {
//     if (typeof window !== "undefined" && localStorage.getItem("isAdmin") !== "true") {
//       router.push("/admin/login");
//     }
//   }, []);

//   const handleEditClick = (index) => {
//     setEditIndex(index);
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const updatedImages = [...images];
//       updatedImages[editIndex].src = URL.createObjectURL(file); // For preview only
//       setImages(updatedImages);
//       setEditIndex(null);
//     }
//   };

//   return (
//     <div className="bg-gray-100 min-h-screen">
//       <Navbar />
//       <div className="max-w-6xl mx-auto px-4 py-12">
//         <h1 className="text-4xl font-bold text-center text-pink-700 mb-10">Admin Gallery</h1>

//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
//           {images.map((img, i) => (
//             <div
//               key={i}
//               className={`group relative overflow-hidden shadow-md ${img.size}`}
//             >
//               {/* Editable Button */}
//               <button
//                 onClick={() => handleEditClick(i)}
//                 className="absolute top-2 left-2 text-black bg-white text-xs px-2 py-1 rounded shadow hover:bg-yellow-200 z-10"
//               >
//                 ✏️ Edit
//               </button>

//               {/* Image */}
//               <img
//                 src={img.src}
//                 alt={img.title}
//                 className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110"
//               />

//               {/* Title Overlay */}
//               <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/70 to-transparent p-2 text-sm">
//                 {img.title}
//               </div>

//               {/* Icons */}
//               <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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

//         {/* Edit Modal */}
//         {editIndex !== null && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//             <div className="bg-white p-6 rounded shadow-lg w-full max-w-sm">
//               <h2 className="text-lg font-semibold mb-4 text-black ">Change Image</h2>
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={handleImageChange}
//                 className="mb-4 text-black"
//               />
//               <button
//                 onClick={() => setEditIndex(null)}
//                 className="text-red-600 hover:underline"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Navbar from "@/components/Navbar";
import { Heart, Share2, ZoomIn } from "lucide-react";

const initialImages = [
  { src: "/image1.jpg", title: "Traditional Ceremony", size: "col-span-2 row-span-2" },
  { src: "/image2.jpg", title: "Engagement", size: "col-span-1 row-span-1" },
  { src: "/image3.jpg", title: "Haldi Function", size: "col-span-1 row-span-2" },
  { src: "/mainimage.jpg", title: "Pre-Wedding Shoot", size: "col-span-1 row-span-1" },
  { src: "/marriage.jpg", title: "Reception", size: "col-span-2 row-span-1" },
  { src: "/shadow.jpg", title: "Sangeet Night", size: "col-span-1 row-span-1" },
  { src: "/ring.jpg", title: "Candid Moments", size: "col-span-1 row-span-1" },
  { src: "/image2.jpg", title: "Family Portrait", size: "col-span-2 row-span-1" },
  { src: "/lastimage.jpg", title: "Friends Forever", size: "col-span-1 row-span-1" },
];

export default function AdminGallery() {
  const [images, setImages] = useState(initialImages);
  const [editIndex, setEditIndex] = useState(null);
  const router = useRouter();

  useEffect(() => {
    // Check if the admin is logged in
    if (typeof window !== "undefined" && localStorage.getItem("isAdmin") !== "true") {
      router.push("/admin/login");
    } else {
      // Load the saved images from localStorage if any
      const savedImages = localStorage.getItem("adminGalleryImages");
      if (savedImages) {
        setImages(JSON.parse(savedImages));
      }
    }
  }, []);

  const handleEditClick = (index) => {
    setEditIndex(index);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create a temporary URL for the uploaded image to preview it
      const imageUrl = URL.createObjectURL(file);

      // Update the image in the state
      const updatedImages = [...images];
      updatedImages[editIndex].src = imageUrl; // Set the new image URL in the corresponding index
      setImages(updatedImages);

      // Save the updated images in localStorage
      localStorage.setItem("adminGalleryImages", JSON.stringify(updatedImages));

      // Close the edit modal
      setEditIndex(null);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center text-pink-700 mb-10">Admin Gallery</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {images.map((img, i) => (
            <div key={i} className={`group relative overflow-hidden shadow-md ${img.size}`}>
              {/* Editable Button */}
              <button
                onClick={() => handleEditClick(i)}
                className="absolute top-2 left-2 text-black bg-white text-xs px-2 py-1 rounded shadow hover:bg-yellow-200 z-10"
              >
                ✏️ Edit
              </button>

              {/* Image */}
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
          ))}
        </div>

        {/* Edit Modal */}
        {editIndex !== null && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded shadow-lg w-full max-w-sm">
              <h2 className="text-lg font-semibold mb-4 text-black">Change Image</h2>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="mb-4 text-black"
              />
              <button
                onClick={() => setEditIndex(null)}
                className="text-red-600 hover:underline"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
