// import { Facebook, Instagram, Twitter, Mail } from "lucide-react";

// export default function Footer() {
//   return (
//     <footer className="bg-pink-700 text-white py-10 px-6 md:px-20">
//       <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 text-sm">
//         {/* Address */}
//         <div>
//           <h4 className="text-lg font-semibold mb-3">Contact Us</h4>
//           <p>Matrimony Bliss Pvt. Ltd.</p>
//           <p>123 Love Street, Chennai, India</p>
//           <p>Email: support@matrimonybliss.com</p>
//           <p>Phone: +91 98765 43210</p>
//         </div>

//         {/* Other Services */}
//         <div>
//           <h4 className="text-lg font-semibold mb-3">Other Services</h4>
//           <ul className="space-y-2">
//             <li><a href="#" className="hover:underline">Wedding Planning</a></li>
//             <li><a href="#" className="hover:underline">Astrology Matching</a></li>
//             <li><a href="#" className="hover:underline">Photography</a></li>
//             <li><a href="#" className="hover:underline">Gift Store</a></li>
//           </ul>
//         </div>

//         {/* Help & Info */}
//         <div>
//           <h4 className="text-lg font-semibold mb-3">Help & Info</h4>
//           <ul className="space-y-2">
//             <li><a href="#" className="hover:underline">FAQ</a></li>
//             <li><a href="#" className="hover:underline">Terms of Service</a></li>
//             <li><a href="#" className="hover:underline">Privacy Policy</a></li>
//             <li><a href="#" className="hover:underline">Contact Support</a></li>
//           </ul>
//         </div>

//         {/* Feedback & Social */}
//         <div>
//           <h4 className="text-lg font-semibold mb-3">Feedback</h4>
//           <p>We'd love to hear from you!</p>
//           <a href="mailto:feedback@matrimonybliss.com" className="text-pink-200 hover:underline block mt-1">Send Feedback</a>
//           <div className="flex gap-4 mt-4">
//             <a href="https://facebook.com" target="_blank" rel="noreferrer">
//               <Facebook className="w-5 h-5 hover:text-pink-300" />
//             </a>
//             <a href="https://instagram.com" target="_blank" rel="noreferrer">
//               <Instagram className="w-5 h-5 hover:text-pink-300" />
//             </a>
//             <a href="https://twitter.com" target="_blank" rel="noreferrer">
//               <Twitter className="w-5 h-5 hover:text-pink-300" />
//             </a>
//             <a href="mailto:support@matrimonybliss.com">
//               <Mail className="w-5 h-5 hover:text-pink-300" />
//             </a>
//           </div>
//         </div>
//       </div>

     
//     </footer>
//   );
// }


export default function Details() {
    return (
      <section
        className="py-16 px-6 md:px-20  bg-pink-100 text-center"
        data-aos="fade-up"
      >
        <h2 className="text-3xl font-semibold mb-12 text-pink-700" data-aos="fade-up">
          Platform Highlights
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div data-aos="fade-up" data-aos-delay="100">
            <img src="/secure.png" alt="Secure Platform" className="w-16 mx-auto mb-4" />
            <h3 className="text-lg font-bold">100% Secure</h3>
            <p className="text-gray-600 mt-2">End-to-end encryption ensures your data is always safe.</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="200">
            <img src="/24.png" alt="24/7 Support" className="w-16 mx-auto mb-4" />
            <h3 className="text-lg font-bold">24/7 Support</h3>
            <p className="text-gray-600 mt-2">Get help from our team anytime you need it.</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="300">
            <img src="/vibrantcommunity.png" alt="Vibrant Community" className="w-16 mx-auto mb-4" />
            <h3 className="text-lg font-bold">Vibrant Community</h3>
            <p className="text-gray-600 mt-2">Thousands of active users waiting to meet you.</p>
          </div>
        </div>
      </section>
    );
  }
  