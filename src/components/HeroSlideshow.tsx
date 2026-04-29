/* ==========================================
   HERO SLIDESHOW — Used by: HomePage (Index)
   Related to: slide images in assets/slides
   Auto-rotating slideshow with smooth crossfade transitions.
   ========================================== */

import { useState, useEffect } from "react";
import slide1 from "@/assets/slides/slide1.jpg";
import slide2 from "@/assets/slides/slide2.jpg";
import slide3 from "@/assets/slides/slide3.jpg";

// -- Slide data with overlay text --
const slides = [
  { image: slide1, title: "Latest Electronics", subtitle: "Discover cutting-edge gadgets and devices" },
  { image: slide2, title: "Fashion & Style", subtitle: "Elevate your wardrobe with premium picks" },
  { image: slide3, title: "Fresh Groceries", subtitle: "Farm-fresh produce delivered to your door" },
];

const HeroSlideshow = () => {
  const [current, setCurrent] = useState(0);

  // -- Auto-advance slides every 5 seconds --
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[50vh] md:h-[65vh] overflow-hidden rounded-xl">
      {/* -- Slide images with crossfade -- */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{ opacity: index === current ? 1 : 0 }}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
            loading={index === 0 ? "eager" : "lazy"}
          />
          {/* -- Dark gradient overlay -- */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>
      ))}

      {/* -- Text overlay -- */}
      <div className="absolute bottom-10 left-6 md:left-12 z-10">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-2">
          {slides[current].title}
        </h2>
        <p className="text-sm md:text-lg text-muted-foreground max-w-md">
          {slides[current].subtitle}
        </p>
      </div>

      {/* -- Dot indicators -- */}
      <div className="absolute bottom-4 right-6 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              i === current ? "bg-primary w-7" : "bg-foreground/30"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlideshow;
