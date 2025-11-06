// import { useEffect, useState } from "react";
// import { useRouter } from "next/router";
// import { Pencil } from "lucide-react";
// import AOS from "aos";
// import "aos/dist/aos.css";

// const isAdmin = true; // Replace with real admin check

// export default function Home() {
//   const router = useRouter();
//   const [heroTitle, setHeroTitle] = useState("Find Your Perfect Match");
//   const [heroDesc, setHeroDesc] = useState("Join the most trusted matrimony platform...");
//   const [editing, setEditing] = useState({ title: false, desc: false });

//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true });
//   }, []);

//   return (
//     <div className="bg-pink-50 text-gray-800">
//       <section
//         className="relative text-center py-20 px-6 md:px-20 bg-cover bg-center"
//         style={{ backgroundImage: "url('/hero-bg.jpg')" }}
//         data-aos="fade-up"
//       >
//         <div className="relative">
//           {editing.title ? (
//             <input
//               value={heroTitle}
//               onChange={(e) => setHeroTitle(e.target.value)}
//               onBlur={() => setEditing((prev) => ({ ...prev, title: false }))}
//               className="text-4xl md:text-5xl font-bold text-pink-700 bg-white/80 px-2 py-1 rounded"
//             />
//           ) : (
//             <h1 className="text-4xl md:text-5xl font-bold mb-4 text-pink-700">
//               {heroTitle}
//               {isAdmin && (
//                 <button onClick={() => setEditing((prev) => ({ ...prev, title: true }))}>
//                   <Pencil className="inline ml-2 w-4 h-4 text-pink-500" />
//                 </button>
//               )}
//             </h1>
//           )}

//           {editing.desc ? (
//             <textarea
//               value={heroDesc}
//               onChange={(e) => setHeroDesc(e.target.value)}
//               onBlur={() => setEditing((prev) => ({ ...prev, desc: false }))}
//               className="text-lg md:text-xl bg-white/80 px-3 py-2 rounded w-full max-w-2xl mx-auto"
//             />
//           ) : (
//             <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
//               {heroDesc}
//               {isAdmin && (
//                 <button onClick={() => setEditing((prev) => ({ ...prev, desc: true }))}>
//                   <Pencil className="inline ml-2 w-4 h-4 text-pink-500" />
//                 </button>
//               )}
//             </p>
//           )}
//         </div>

//         <button
//           onClick={() => router.push("Gallery")}
//           className="bg-pink-600 text-white px-6 py-3 rounded-full hover:bg-pink-700 transition"
//         >
//           Get Started
//         </button>
//       </section>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Footer from "@/components/Footer";
import Details from "@/components/Details";
import { Pencil } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

function EditableText({ text, className }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(text);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") setEditing(false);
  };

  return (
    <div className="relative inline-block">
      {editing ? (
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className={className + " border border-gray-300 px-2 py-1 rounded"}
        />
      ) : (
        <span className={className + " relative"}>
          {value}
          <button
            onClick={() => setEditing(true)}
            className="ml-2 text-gray-500 absolute -top-2 -right-5"
          >
            <Pencil className="inline w-4 h-4" />
          </button>
        </span>
      )}
    </div>
  );
}

function EditableImage({ src, alt, className }) {
  const [editing, setEditing] = useState(false);
  const [imageUrl, setImageUrl] = useState(src);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") setEditing(false);
  };

  return (
    <div className="relative w-fit">
      {editing ? (
        <input
          type="text"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          onKeyDown={handleKeyDown}
          className="border border-gray-300 px-2 py-1 rounded text-sm"
        />
      ) : (
        <div className="relative">
          <img src={imageUrl} alt={alt} className={className} />
          <button
            onClick={() => setEditing(true)}
            className="absolute top-2 right-2 bg-white p-1 rounded-full shadow"
          >
            <Pencil className="w-4 h-4 text-gray-700" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="bg-pink-50 text-gray-800">
      <section
        className="relative text-center py-20 px-6 md:px-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
        data-aos="fade-up"
      >
        <EditableText text="Find Your Perfect Match" className="text-4xl md:text-5xl font-bold mb-4 text-pink-700" />
        <EditableText
          text="Join the most trusted matrimony platform to discover your soulmate with ease and authenticity."
          className="text-lg md:text-xl max-w-2xl mx-auto mb-6"
        />
        <button
          onClick={() => router.push("Gallery")}
          className="bg-pink-600 text-white px-6 py-3 rounded-full hover:bg-pink-700 transition"
        >
          Get Started
        </button>
      </section>

      <section className="py-16 px-6 md:px-20 bg-white text-center" data-aos="fade-up">
        <EditableImage src="/logo2.png" alt="Platform Logo" className="mx-auto mb-6 w-24" />
        <EditableText text="About Us" className="text-3xl font-semibold mb-4" />
        <EditableText
          text="We believe in meaningful connections. Our platform is designed to bring together people based on shared values, interests, and life goals. With 24/7 support and verified profiles, we ensure a safe and genuine experience."
          className="max-w-3xl mx-auto text-gray-600"
        />
      </section>

      <section className="py-16 px-6 md:px-20 bg-pink-100 text-center" data-aos="fade-up">
        <EditableText text="Why Choose Us?" className="text-3xl font-semibold mb-12" />
        <div className="grid md:grid-cols-3 gap-8">
          {["Verified Profiles", "Smart Matching", "Privacy First"].map((feature, i) => (
            <div key={i} data-aos="fade-up" data-aos-delay={`${(i + 1) * 100}`}>
              <EditableImage
                src={["/verified.png", "/match.png", "/privacy.png"][i]}
                alt={feature}
                className="mx-auto mb-4 w-10"
              />
              <EditableText text={feature} className="text-xl font-bold text-pink-700" />
              <EditableText
                text={
                  [
                    "All members undergo identity checks for your safety.",
                    "Advanced algorithm to match you with compatible profiles.",
                    "Your personal data is encrypted and never shared without consent."
                  ][i]
                }
                className="text-gray-600 mt-2"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-6 md:px-20 bg-white text-center" data-aos="fade-up">
        <EditableText text="Success Stories" className="text-3xl font-semibold mb-12" />
        <div className="grid md:grid-cols-2 gap-8">
          {["/image2.jpg", "/mainimage.jpg"].map((src, i) => (
            <div
              key={i}
              className="bg-pink-50 p-6 rounded-xl shadow"
              data-aos="fade-up"
              data-aos-delay={`${(i + 1) * 100}`}
            >
              <EditableImage src={src} alt={`Couple ${i + 1}`} className="w-40 h-24 mx-auto rounded-full mb-4" />
              <EditableText
                text={
                  i === 0
                    ? "We met on this platform and everything clicked. Thank you for bringing us together!"
                    : "Very user-friendly and safe. I found someone who truly understands me."
                }
                className=""
              />
              <EditableText
                text={i === 0 ? "– Tanya & Roshan" : "– Priya & Karan"}
                className="block mt-4 font-semibold text-pink-700"
              />
            </div>
          ))}
        </div>
      </section>

      <Details />
      <Footer />
    </div>
  );
}
