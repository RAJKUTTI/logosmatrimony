import { useEffect, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css"; // Don't forget to import AOS CSS

export default function AutoSlideGallery() {
  const containerRef = useRef(null);

  const images = [
    "/image1.jpg",
    "/image2.jpg",
    "/image3.jpg",
    "/image4.jpg",
    "/image1.jpg",
    "/image2.jpg",
  ];

  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration (in ms)
      once: true, // Only animate once when the element comes into view
    });

    const container = containerRef.current;
    let scrollAmount = 0;

    const scroll = () => {
      if (container) {
        scrollAmount += 1;
        container.scrollLeft = scrollAmount;

        // Reset scroll when it reaches end
        if (scrollAmount >= container.scrollWidth - container.clientWidth) {
          scrollAmount = 0;
        }
      }
    };

    const interval = setInterval(scroll, 20); // Speed of scroll

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return (
    <div className="p-6 bg-white max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-pink-700 mb-6" data-aos="fade-up">
        Beautiful Moments
      </h2>

      <div
        ref={containerRef}
        className="flex gap-4 overflow-x-auto scroll-smooth px-2"
        style={{ scrollBehavior: "smooth", scrollbarWidth: "none" }} // Hide scrollbar
      >
        {images.map((src, index) => (
          <div
            key={index}
            className="shrink-0 w-[300px] h-[200px] rounded-xl overflow-hidden shadow-md"
            data-aos="zoom-in" // AOS animation for each image
            data-aos-delay={index * 100} // Delay to stagger the animation
          >
            <img
              src={src}
              alt={`Image ${index}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
