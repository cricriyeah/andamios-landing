"use client";

import { useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SobreNosotros from "./components/SobreNosotros";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";

export default function Home() {
  const revealRefs = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.style.opacity = "1";
            e.target.style.transform = "translateY(0)";
          }
        }),
      { threshold: 0.12 }
    );
    revealRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const addRevealRef = (el) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el);
  };

  return (
    <>
      <Navbar />
      <Hero />
      <SobreNosotros addRevealRef={addRevealRef} />
      <Contacto addRevealRef={addRevealRef} />
      <Footer />
    </>
  );
}
