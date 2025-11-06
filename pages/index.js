// import React from 'react'
// import Navbar from '@/components/Navbar'
// import Landing from '@/components/Landing'
// import { useRouter } from "next/router";
// import { useEffect } from "react";
// import Autoscrollgallery from '@/components/Autoscrollgallery';

// const index = () => {


//   return (
//     <div>
//       <Navbar/>
//       <Autoscrollgallery/>
//       <Landing/>
//     </div>
//   )
// }

// export default index


// import { useEffect } from "react";
// import { useRouter } from "next/router";

// export default function Home() {
//   const router = useRouter();
//   useEffect(() => { router.push("/gallery"); }, []);
//   return null;
// }



import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Landing from '@/components/Landing';
import Autoscrollgallery from '@/components/Autoscrollgallery';
import { ArrowUp } from 'lucide-react'; // Optional: any icon you like

const Index = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      <Navbar />
      <Autoscrollgallery />
      <Landing />

      {/* Back to Top Button */}
      {showButton && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-pink-600 hover:bg-pink-700 text-white p-3 rounded-full shadow-lg transition-opacity z-50"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
};

export default Index;
