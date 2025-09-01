"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { productsList } from "@/data/products";
import Link from "next/link";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  //   const heroSlides = [
  //     {
  //       title: "Summer Collection 2023",
  //       subtitle: "Discover the latest trends in fashion",
  //       description: "Get up to 50% off on selected items. Limited time offer.",
  //       image: "/summer-collection.jpg",
  //       cta: "Shop Now",
  //       color: "bg-gradient-to-r from-amber-500 to-pink-500"
  //     },
  //     {
  //       title: "New Tech Gadgets",
  //       subtitle: "Innovation at your fingertips",
  //       description: "Check out our newest tech arrivals with exclusive deals.",
  //       image: "/tech-gadgets.jpg",
  //       cta: "Explore Tech",
  //       color: "bg-gradient-to-r from-blue-500 to-purple-600"
  //     },
  //     {
  //       title: "Home Essentials",
  //       subtitle: "Transform your living space",
  //       description: "Create the home of your dreams with our premium collection.",
  //       image: "/home-decor.jpg",
  //       cta: "Discover More",
  //       color: "bg-gradient-to-r from-emerald-500 to-teal-700"
  //     }
  //   ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % productsList.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className={`absolute inset-0 ${productsList[currentSlide].color} opacity-70`}
        ></div>
        <Image
          src={productsList[currentSlide].image}
          alt="Hero background"
          fill
          className="object-cover mix-blend-overlay"
          priority
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 z-10 text-center text-white">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">
            {productsList[currentSlide].name}
          </h1>

          <p className="text-lg mb-8 max-w-2xl mx-auto animate-fade-in-delay-2">
            {productsList[currentSlide].description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-3">
            <Link
              href={"/products"}
              className="px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
        {productsList.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full ${
              currentSlide === index ? "bg-white" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-white/10 animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-10 w-16 h-16 rounded-full bg-white/10 animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-1/4 w-24 h-24 rounded-full bg-white/5 animate-pulse-slower"></div>

      {/* Custom animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
        .animate-fade-in-delay {
          opacity: 0;
          animation: fadeIn 0.8s ease-out 0.3s forwards;
        }
        .animate-fade-in-delay-2 {
          opacity: 0;
          animation: fadeIn 0.8s ease-out 0.6s forwards;
        }
        .animate-fade-in-delay-3 {
          opacity: 0;
          animation: fadeIn 0.8s ease-out 0.9s forwards;
        }
        @keyframes pulseSlow {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        .animate-pulse-slow {
          animation: pulseSlow 6s infinite;
        }
        .animate-pulse-slower {
          animation: pulseSlow 8s infinite;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
