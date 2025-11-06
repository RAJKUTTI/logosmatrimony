// 'use client';

// import { motion, useAnimation } from "framer-motion";
// import { useEffect, useRef } from "react";
// import { useInView } from "react-intersection-observer";

// export default function ScrollFadeIn({ children, delay = 0 }) {
//   const controls = useAnimation();
//   const [ref, inView] = useInView({ triggerOnce: true });
//   const initial = { opacity: 0, y: 30 };
//   const animate = { opacity: 1, y: 0 };

//   useEffect(() => {
//     if (inView) {
//       controls.start(animate);
//     }
//   }, [controls, inView]);

//   return (
//     <motion.div
//       ref={ref}
//       initial={initial}
//       animate={controls}
//       transition={{ duration: 0.6, delay }}
//     >
//       {children}
//     </motion.div>
//   );
// }
