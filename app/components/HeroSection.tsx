"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      // Animate text content
      gsap.from(textRef.current?.children || [], {
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });

      // Animate video container
      gsap.from(videoRef.current, {
        opacity: 0,
        x: 100,
        duration: 1,
        delay: 0.3,
        ease: "power3.out",
      });

      // Animate stats
      gsap.from(statsRef.current?.children || [], {
        opacity: 0,
        scale: 0.5,
        duration: 0.6,
        stagger: 0.15,
        delay: 0.8,
        ease: "back.out(1.7)",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-white to-orange-50 pt-20 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div ref={textRef} className="text-center lg:text-left space-y-6">
            <div className="inline-block">
              <span className="text-amber-700 font-semibold text-sm uppercase tracking-wider bg-amber-100 px-4 py-2 rounded-full">
                Welcome to Your Transformation
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight">
              Unlock Your
              <span className="block text-amber-700">Full Potential</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Empower yourself to live with courage, clarity, and consistency.
              I'm here to guide you on your journey to becoming the best version
              of yourself.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <a
                href="#contact"
                className="bg-amber-700 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-amber-800 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Start Your Journey
              </a>
              <a
                href="#services"
                className="border-2 border-amber-700 text-amber-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-amber-50 transition-all"
              >
                Explore Services
              </a>
            </div>

            {/* Stats */}
            <div
              ref={statsRef}
              className="grid grid-cols-3 gap-3 sm:gap-6 pt-8"
            >
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-700">
                  500+
                </div>
                <div className="text-xs sm:text-sm text-gray-600 mt-1">
                  Clients Coached
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-700">
                  15+
                </div>
                <div className="text-xs sm:text-sm text-gray-600 mt-1">
                  Years Experience
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-700">
                  98%
                </div>
                <div className="text-xs sm:text-sm text-gray-600 mt-1">
                  Success Rate
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Video */}
          <div ref={videoRef} className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gray-900">
              <div className="aspect-video">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/b3g_U5qiy5E?autoplay=1&mute=1&loop=1&playlist=b3g_U5qiy5E"
                  title="Coach Introduction"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="hidden lg:block absolute -z-10 top-10 -right-10 w-72 h-72 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
            <div className="hidden lg:block absolute -z-10 -bottom-10 -left-10 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-amber-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
