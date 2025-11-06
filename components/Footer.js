import { Facebook, Instagram, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white px-6 py-12 md:px-20">
      <div className="grid md:grid-cols-5 gap-10 text-sm">
        
        {/* Address */}
        <div data-aos="fade-up">
          <h3 className="text-lg font-semibold mb-3 text-pink-500">Address</h3>
          <p>Logos Matrimonial Pvt. Ltd.</p>
          <p>No.12, Old Bus stand</p>
          <p>Tirupur, Tamil Nadu - 641602</p>
          <p>India</p>
        </div>

        {/* Social Media */}
        <div data-aos="fade-up" data-aos-delay="100">
          <h3 className="text-lg font-semibold mb-3 text-pink-500">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" className="hover:text-pink-400"><Facebook /></a>
            <a href="#" className="hover:text-pink-400"><Instagram /></a>
            <a href="#" className="hover:text-pink-400"><Twitter /></a>
            <a href="mailto:support@dreammatrimony.com" className="hover:text-pink-400"><Mail /></a>
          </div>
        </div>

        {/* Help & Info */}
        <div data-aos="fade-up" data-aos-delay="200">
          <h3 className="text-lg font-semibold mb-3 text-pink-500">Help & Info</h3>
          <ul>
            <li><a href="#" className="hover:text-pink-400">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-pink-400">Terms of Service</a></li>
            <li><a href="#" className="hover:text-pink-400">FAQs</a></li>
            <li><a href="#" className="hover:text-pink-400">Contact Us</a></li>
          </ul>
        </div>

        {/* Other Services */}
        <div data-aos="fade-up" data-aos-delay="300">
          <h3 className="text-lg font-semibold mb-3 text-pink-500">Other Services</h3>
          <ul>
            <li><a href="#" className="hover:text-pink-400">Wedding Planning</a></li>
            <li><a href="#" className="hover:text-pink-400">Pre-Marital Counseling</a></li>
            <li><a href="#" className="hover:text-pink-400">Astrology Services</a></li>
          </ul>
        </div>

        {/* Feedback */}
        <div data-aos="fade-up" data-aos-delay="400">
          <h3 className="text-lg font-semibold mb-3 text-pink-500">Feedback</h3>
          <form className="flex flex-col gap-2 text-white">
            <input
              type="email"
              placeholder="Your Email"
              className="p-2 rounded text-white"
            />
            <textarea
              placeholder="Your Feedback"
              rows="3"
              className="p-2 rounded text-white"
            ></textarea>
            <button
              type="submit"
              className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded"
            >
              Submit
            </button>
          </form>
        </div>
      </div>

      <div className="text-center mt-10 text-gray-400 text-xs">
        © {new Date().getFullYear()} Logos Matrimonial. All rights reserved.
      </div>
    </footer>
  );
}
