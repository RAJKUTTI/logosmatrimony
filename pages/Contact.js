// pages/contact.js
'use client';

import { useEffect, useState, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import emailjs from "@emailjs/browser";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("");
  
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "raja8124",    // Replace with your service ID
        "template_52emc1f",   // Replace with your template ID
        formRef.current,
        "7dEGxhvE3VnZuQZWt"     // Replace with your public key
      )
      .then(
        (result) => {
          console.log(result.text);
          setStatus("Message sent successfully!");
          formRef.current.reset();
        },
        (error) => {
          console.log(error.text);
          setStatus("Failed to send message. Please try again.");
        }
      );
  };

  return (
    <>
    <Navbar/>
    <div className="bg-white text-gray-800 max-w-7xl mx-auto">
      <section className="text-center py-20 px-6 md:px-20 bg-pink-50" data-aos="fade-up">
        <h1 className="text-4xl md:text-5xl font-bold text-pink-700 mb-4">Get in Touch</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-600">
          Have questions or feedback? We’d love to hear from you!
        </p>
      </section>

      <section className="py-16 px-6 md:px-20" data-aos="fade-up">
        <div className="max-w-3xl mx-auto bg-pink-50 p-8 rounded-xl shadow">
          <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Name</label>
              <input type="text" name="user_name" required className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-pink-300" />
            </div>
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Email</label>
              <input type="email" name="user_email" required className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-pink-300" />
            </div>
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Message</label>
              <textarea name="message" rows="5" required className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-pink-300"></textarea>
            </div>
            <button type="submit" className="bg-pink-600 text-white px-6 py-3 rounded-full hover:bg-pink-700 transition">
              Send Message
            </button>
            {status && <p className="text-sm text-green-600 mt-2">{status}</p>}
          </form>
        </div>
      </section>

  <Footer/>
    </div>
    </>
  );
}
