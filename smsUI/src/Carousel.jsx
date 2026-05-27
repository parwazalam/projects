import { useEffect, useState } from "react";
import "./Carousel.css";

import img1 from "./assets/building.png";
import img2 from "./assets/photo1.jpeg";
import img3 from "./assets/photo2.jpeg";
import img4 from "./assets/photo3.jpeg";
import img5 from "./assets/photo4.jpeg";
import img6 from "./assets/photo5.jpeg";
import img7 from "./assets/photo6.jpeg";

const images = [img1, img2, img3, img4, img5, img6, img7];
function Carousel() {
  const [current, setCurrent] = useState(0);

  // Auto slide
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(slideInterval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <div className="carousel">

      <button className="arrow left" onClick={prevSlide}>
        ❮
      </button>

      <img
        src={images[current]}
        alt="School"
        className="carousel-image"
      />

      <button className="arrow right" onClick={nextSlide}>
        ❯
      </button>

      <div className="dots">
        {images.map((_, index) => (
          <span
            key={index}
            className={`dot ${current === index ? "active" : ""}`}
            onClick={() => setCurrent(index)}
          ></span>
        ))}
      </div>

    </div>
  );
}

export default Carousel;