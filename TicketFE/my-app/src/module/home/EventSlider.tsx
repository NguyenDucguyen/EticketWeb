"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";

export const EventSlider = () => {
  const images = [
    "https://assets.cticket.vn/tix/2025-kim-jaejoong-asia-tour-concert-beauty-in-chaos-in-hanoi/Thumbnail_1600%20x%20900%20px.webp?w=1500&q=75",
    "https://assets.cticket.vn/tix/uppoom-1st-fan-meeting-vietnam-my-stand-in-world-tour/2.thumbnail_1600x900.webp?w=1500&q=75",
  ];

  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 3000 }}
      loop
      className="rounded-2xl overflow-hidden mb-5"
    >
      {images.map((src, idx) => (
        <SwiperSlide key={idx}>
          <img
            src={src}
            alt={`Slide ${idx + 1}`}
            className="w-full h-[250px] object-cover"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};
