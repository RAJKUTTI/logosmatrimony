// import { useEffect } from "react";
// import { useRouter } from "next/router";
// import Footer from "@/components/Footer";
// import AOS from "aos";
// import "aos/dist/aos.css"; // Don't forget to import the AOS CSS

// export default function Home() {
//   const router = useRouter();

//   useEffect(() => {
//     // Initialize AOS
//     AOS.init({
//       duration: 1000, // Animation duration (in ms)
//       once: true, // Only animate once when the element comes into view
//     });
//   }, []);

//   return (
//     <div className="bg-pink-50 text-gray-800">
//       {/* Hero Section */}
//       <section
//         className="text-center py-20 px-6 md:px-20"
//         data-aos="fade-up" // Animation on scroll
//       >
//         <h1 className="text-4xl md:text-5xl font-bold mb-4 text-pink-700">
//           Find Your Perfect Match
//         </h1>
//         <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
//           Join the most trusted matrimony platform to discover your soulmate
//           with ease and authenticity.
//         </p>
//         <button
//           onClick={() => router.push("Gallery")}
//           className="bg-pink-600 text-white px-6 py-3 rounded-full hover:bg-pink-700 transition"
//         >
//           Get Started
//         </button>
//       </section>

//       {/* About Section */}
//       <section
//         className="py-16 px-6 md:px-20 bg-white text-center"
//         data-aos="fade-up"
//       >
//         <h2 className="text-3xl font-semibold mb-4">About Us</h2>
//         <p className="max-w-3xl mx-auto text-gray-600">
//           We believe in meaningful connections. Our platform is designed to
//           bring together people based on shared values, interests, and life
//           goals. With 24/7 support and verified profiles, we ensure a safe and
//           genuine experience.
//         </p>
//       </section>

//       {/* Features Section */}
//       <section
//         className="py-16 px-6 md:px-20 bg-pink-100 text-center"
//         data-aos="fade-up"
//       >
//         <h2 className="text-3xl font-semibold mb-12">Why Choose Us?</h2>
//         <div className="grid md:grid-cols-3 gap-8">
//           <div data-aos="fade-up" data-aos-delay="100">
//             <h3 className="text-xl font-bold text-pink-700">Verified Profiles</h3>
//             <p className="text-gray-600 mt-2">All members undergo identity checks for your safety.</p>
//           </div>
//           <div data-aos="fade-up" data-aos-delay="200">
//             <h3 className="text-xl font-bold text-pink-700">Smart Matching</h3>
//             <p className="text-gray-600 mt-2">Advanced algorithm to match you with compatible profiles.</p>
//           </div>
//           <div data-aos="fade-up" data-aos-delay="300">
//             <h3 className="text-xl font-bold text-pink-700">Privacy First</h3>
//             <p className="text-gray-600 mt-2">Your personal data is encrypted and never shared without consent.</p>
//           </div>
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section
//         className="py-16 px-6 md:px-20 bg-white text-center"
//         data-aos="fade-up"
//       >
//         <h2 className="text-3xl font-semibold mb-12">Success Stories</h2>
//         <div className="grid md:grid-cols-2 gap-8">
//           <div className="bg-pink-50 p-6 rounded-xl shadow" data-aos="fade-up" data-aos-delay="100">
//             <p>"We met on this platform and everything clicked. Thank you for bringing us together!"</p>
//             <span className="block mt-4 font-semibold text-pink-700">– Anjali & Raj</span>
//           </div>
//           <div className="bg-pink-50 p-6 rounded-xl shadow" data-aos="fade-up" data-aos-delay="200">
//             <p>"Very user-friendly and safe. I found someone who truly understands me."</p>
//             <span className="block mt-4 font-semibold text-pink-700">– Priya & Karan</span>
//           </div>
//         </div>
//       </section>

//       <Footer/>
//     </div>
//   );
// }


import { useEffect } from "react";
import { useRouter } from "next/router";
import Footer from "@/components/Footer";
import Details from "@/components/Details";

import AOS from "aos";
import "aos/dist/aos.css"; // Don't forget to import the AOS CSS
import Autoscrollgallery from "@/components/Autoscrollgallery";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 1000, // Animation duration (in ms)
      once: true, // Only animate once when the element comes into view
    });
  }, []);

  return (
    <div className="bg-pink-50 text-gray-800 max-w-7xl mx-auto">
      {/* Hero Section */}
      <section
        className="relative text-center py-20 px-6 md:px-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }} // Replace with your image
        data-aos="fade-up"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-pink-700">
          Find Your Perfect Match
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
          Join the most trusted matrimony platform to discover your soulmate
          with ease and authenticity.
        </p>
        <button
          onClick={() => router.push("Gallery")}
          className="bg-pink-600 text-white px-6 py-3 rounded-full hover:bg-pink-700 transition"
        >
          Get Started
        </button>
      </section>

      {/* About Section */}
      <section
        className="py-16 px-6 md:px-20 bg-white text-center"
        data-aos="fade-up"
      >
        <img
          src="/logo2.png" // Replace with your logo
          alt="Platform Logo"
          className="mx-auto mb-6 w-24"
        />
        <h2 className="text-3xl font-semibold mb-4">About Us</h2>
        <p className="max-w-3xl mx-auto text-gray-600">
          We believe in meaningful connections. Our platform is designed to
          bring together people based on shared values, interests, and life
          goals. With 24/7 support and verified profiles, we ensure a safe and
          genuine experience.
        </p>
      </section>

      {/* Features Section */}
      <section
        className="py-16 px-6 md:px-20 bg-pink-100 text-center"
        data-aos="fade-up"
      >
        <h2 className="text-3xl font-semibold mb-12">Why Choose Us?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div data-aos="fade-up" data-aos-delay="100">
            <img
              src="/verified.png" // Replace with your icon
              alt="Verified Profiles"
              className="mx-auto mb-4 w-10"
            />
            <h3 className="text-xl font-bold text-pink-700">Verified Profiles</h3>
            <p className="text-gray-600 mt-2">
              All members undergo identity checks for your safety.
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="200">
            <img
              src="/match.png" // Replace with your icon
              alt="Smart Matching"
              className="mx-auto mb-4 w-10"
            />
            <h3 className="text-xl font-bold text-pink-700">Smart Matching</h3>
            <p className="text-gray-600 mt-2">
              Advanced algorithm to match you with compatible profiles.
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="300">
            <img
              src="/privacy.png" // Replace with your icon
              alt="Privacy First"
              className="mx-auto mb-4 w-10"
            />
            <h3 className="text-xl font-bold text-pink-700">Privacy First</h3>
            <p className="text-gray-600 mt-2">
              Your personal data is encrypted and never shared without consent.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        className="py-16 px-6 md:px-20 bg-white text-center"
        data-aos="fade-up"
      >
        <h2 className="text-3xl font-semibold mb-12">Success Stories</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-pink-50 p-6 rounded-xl shadow" data-aos="fade-up" data-aos-delay="100">
            <img
              src="/image2.jpg" // Replace with actual photo
              alt="Kritika & Mayank"
              className="w-40 h-24 mx-auto rounded-full mb-4"
            />
            <p>"We met on this platform and everything clicked. Thank you for bringing us together!"</p>
            <span className="block mt-4 font-semibold text-pink-700">– Tanya & Roshan</span>
          </div>
          <div className="bg-pink-50 p-6 rounded-xl shadow" data-aos="fade-up" data-aos-delay="200">
            <img
              src="/mainimage.jpg" // Replace with actual photo
              alt="Priya & Karan"
              className="w-40 h-24 mx-auto rounded-full mb-4"
            />
            <p>"Very user-friendly and safe. I found someone who truly understands me."</p>
            <span className="block mt-4 font-semibold text-pink-700">– Priya & Karan</span>
          </div>
        </div>
      </section>
    <Details/>
    
      <Footer />
    </div>
  );
}
