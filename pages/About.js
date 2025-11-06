// pages/about.js
'use client';

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
    <Navbar/>
    <div className="bg-white text-gray-800 max-w-7xl mx-auto">
      {/* Header Section */}
      <section className="text-center py-20 px-6 md:px-20 bg-pink-50" data-aos="fade-up">
        <h1 className="text-4xl md:text-5xl font-bold text-pink-700 mb-4">
          About Logos Matrimonial
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-600">
          Empowering meaningful relationships through trust, technology, and tradition.
        </p>
      </section>

      {/* Our Mission */}
      <section className="py-16 px-6 md:px-20 text-center bg-white" data-aos="fade-up">
        <h2 className="text-3xl font-semibold text-pink-700 mb-6">Our Mission</h2>
        <p className="max-w-3xl mx-auto text-gray-700">
          At MyMatrimony, our mission is to connect hearts through genuine, thoughtful matchmaking.
          We aim to create a platform that is not only reliable and easy to use but also deeply rooted
          in values that matter. Our technology-driven approach ensures efficiency without compromising
          on the emotional connection.
        </p>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-16 px-6 md:px-20 bg-pink-100 text-center" data-aos="fade-up">
        <h2 className="text-3xl font-semibold mb-12 text-pink-700">What Sets Us Apart</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div data-aos="fade-up" data-aos-delay="100">
            <h3 className="text-xl font-bold text-pink-700">Verified Community</h3>
            <p className="text-gray-600 mt-2">
              Every profile is carefully reviewed and verified to ensure genuine connections.
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-xl font-bold text-pink-700">Personalized Support</h3>
            <p className="text-gray-600 mt-2">
              Our support team is available 24/7 to assist you with your journey to love.
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="300">
            <h3 className="text-xl font-bold text-pink-700">Cultural Sensitivity</h3>
            <p className="text-gray-600 mt-2">
              We honor traditions while embracing diversity, catering to a wide range of cultural preferences.
            </p>
          </div>
        </div>
      </section>

      {/* Join Us */}
      <section className="py-20 px-6 md:px-20 bg-white text-center" data-aos="fade-up">
        <h2 className="text-3xl font-semibold text-pink-700 mb-4">Join Our Community</h2>
        <p className="text-gray-700 max-w-2xl mx-auto mb-6">
          Whether you're looking for a life partner or exploring meaningful conversations, MyMatrimony welcomes you to a platform built on trust, respect, and connection.
        </p>
        <a href="/gallery">
          <button className="bg-pink-600 text-white px-6 py-3 rounded-full hover:bg-pink-700 transition">
            Explore Matches
          </button>
        </a>
      </section>

    <Footer/>
     
    </div>
    </>
  );
}
