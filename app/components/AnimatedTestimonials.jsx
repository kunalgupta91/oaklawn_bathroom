'use client';

import { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    quote:
      "After years of dreaming about a spa-like bathroom, I finally decided to take the plunge with their company. From start to finish, they exceeded my expectations. Their attention to detail and commitment to quality craftsmanship resulted in a space that feels like a luxurious retreat every time I step inside. I couldn't be happier with the outcome!",
    name: "Jessica P.",
    designation: "Restaurant Critic",
    src:
      "https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?q=80&w=1368&auto=format&fit=crop&ixlib=rb-4.0.3"
  },
  {
    quote:
      "Choosing their experts for my bathroom renovation was one of the best decisions I've made as a homeowner. From the initial consultation to the final touches, their team went above and beyond to ensure my satisfaction. The level of craftsmanship and attention to detail is unmatched. I'm thrilled with my new bathroom and grateful for their expertise.",
    name: "Henry E.",
    designation: "Frequent Visitor",
    src:
      "https://images.unsplash.com/photo-1628749528992-f5702133b686?q=80&w=1368&auto=format&fit=crop&ixlib=rb-4.0.3"
  },
  {
    quote:
      "I was hesitant to start a bathroom remodel project, but their team made the process smooth and stress-free. Their team was professional, communicative, and respectful of my home. The end result? A stunning bathroom that perfectly reflects my style and needs. I highly recommend their services to anyone considering a remodel.",
    name: "Martina Edelweist",
    designation: "Satisfied Customer",
    src:
      "https://images.unsplash.com/photo-1524267213992-b76e8577d046?q=80&w=1368&auto=format&fit=crop&ixlib=rb-4.0.3"
  }
];

const AnimatedTestimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const imageContainerRef = useRef(null);
  const quoteRef = useRef(null);
  const intervalRef = useRef(null);

  const calculateGap = (width) => {
    const minWidth = 1024;
    const maxWidth = 1456;
    const minGap = 60;
    const maxGap = 86;

    if (width <= minWidth) return minGap;
    if (width >= maxWidth)
      return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth));

    return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
  };

  const updateTestimonial = (direction = 0) => {
    const container = imageContainerRef.current;
    if (!container) return;

    const newIndex = (activeIndex + direction + testimonials.length) % testimonials.length;
    const containerWidth = container.offsetWidth;
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.8;

    testimonials.forEach((testimonial, index) => {
      let img = container.querySelector(`[data-index="${index}"]`);
      if (!img) {
        img = document.createElement('img');
        img.src = testimonial.src;
        img.alt = testimonial.name;
        img.classList.add('testimonial-image');
        img.dataset.index = index;
        container.appendChild(img);
      }

      const offset = (index - newIndex + testimonials.length) % testimonials.length;
      const zIndex = testimonials.length - Math.abs(offset);
      const opacity = index === newIndex ? 1 : 1;
      const scale = index === newIndex ? 1 : 0.85;

      let translateX, translateY, rotateY;
      if (offset === 0) {
        translateX = '0%';
        translateY = '0%';
        rotateY = '0deg';
      } else if (offset === 1 || offset === -2) {
        translateX = '20%';
        translateY = `-${(maxStickUp / img.offsetHeight) * 100}%`;
        rotateY = '-15deg';
      } else {
        translateX = '-20%';
        translateY = `-${(maxStickUp / img.offsetHeight) * 100}%`;
        rotateY = '15deg';
      }

      img.style.zIndex = zIndex;
      img.style.opacity = opacity;
      img.style.transform = `translate(${translateX}, ${translateY}) scale(${scale}) rotateY(${rotateY})`;
    });

    setActiveIndex(newIndex);
    const current = testimonials[newIndex];

    if (quoteRef.current) {
      quoteRef.current.innerHTML = current.quote
        .split(' ')
        .map((word) => `<span class="word">${word}</span>`)
        .join(' ');

      const words = quoteRef.current.querySelectorAll('.word');
      words.forEach((word, index) => {
        word.style.opacity = '0';
        word.style.transform = 'translateY(10px)';
        word.style.filter = 'blur(10px)';
        setTimeout(() => {
          word.style.transition =
            'opacity 0.2s ease-in-out, transform 0.2s ease-in-out, filter 0.2s ease-in-out';
          word.style.opacity = '1';
          word.style.transform = 'translateY(0)';
          word.style.filter = 'blur(0)';
        }, index * 20);
      });
    }
  };

  useEffect(() => {
    updateTestimonial(0);
    intervalRef.current = setInterval(() => updateTestimonial(1), 5000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleManualSwitch = (dir) => {
    clearInterval(intervalRef.current);
    updateTestimonial(dir);
  };

  return (
    <div className="testimonial-container">
      <div className="testimonial-grid">
        <div className="image-container" ref={imageContainerRef}></div>
        <div className="testimonial-content">
          <div>
            <h3 className="name">{testimonials[activeIndex].name}</h3>
            <p className="designation">{testimonials[activeIndex].designation}</p>
            <p className="quote" ref={quoteRef}></p>
          </div>
          <br/>
          <div className="arrow-buttons">
            <button className="arrow-button prev-button" onClick={() => handleManualSwitch(-1)}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
              </svg>
            </button>
            <button className="arrow-button next-button" onClick={() => handleManualSwitch(1)}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimatedTestimonials;
