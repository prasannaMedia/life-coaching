'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      // Animate header
      gsap.from('.testimonials-header', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: 'power3.out',
      });

      // Animate testimonial cards
      gsap.from('.testimonial-card', {
        scrollTrigger: {
          trigger: '.testimonials-grid',
          start: 'top 80%',
        },
        opacity: 0,
        y: 60,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
      });

      // Animate stats
      gsap.from('.stats-section', {
        scrollTrigger: {
          trigger: '.stats-section',
          start: 'top 85%',
        },
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        ease: 'back.out(1.7)',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Entrepreneur',
      image: '👩‍💼',
      quote: 'Working with this coach completely transformed my life. I went from feeling stuck and overwhelmed to confident and purposeful. The tools and guidance I received helped me launch my dream business and find balance in my personal life.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Corporate Executive',
      image: '👨‍💼',
      quote: 'The coaching sessions gave me clarity on my career path and helped me navigate a major transition. I\'m now in a leadership position that aligns perfectly with my values and strengths. Highly recommended!',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Teacher & Mother',
      image: '👩‍🏫',
      quote: 'As a working mother, I struggled with guilt and time management. This coaching helped me set boundaries, prioritize what matters, and show up as my best self both at home and at work. Life-changing!',
      rating: 5
    },
    {
      name: 'David Park',
      role: 'Recent Graduate',
      image: '👨‍🎓',
      quote: 'I was lost after graduation, unsure of my direction. The career coaching sessions helped me discover my passion and land a job that I love. The confidence I gained extends to all areas of my life.',
      rating: 5
    },
    {
      name: 'Lisa Thompson',
      role: 'Healthcare Professional',
      image: '👩‍⚕️',
      quote: 'The relationship coaching saved my marriage and improved my communication skills. I learned how to express my needs and truly listen. My relationships have never been stronger.',
      rating: 5
    },
    {
      name: 'James Williams',
      role: 'Small Business Owner',
      image: '👨‍💻',
      quote: 'The accountability program kept me focused and motivated. Having regular check-ins helped me stay on track with my business goals. My revenue has doubled in six months!',
      rating: 5
    }
  ];

  return (
    <section ref={sectionRef} id="testimonials" className="py-16 md:py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="testimonials-header text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Client Success Stories
            </h2>
            <div className="w-20 h-1 bg-amber-700 mx-auto mb-6"></div>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Real transformations from people just like you
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="testimonials-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="testimonial-card bg-gradient-to-br from-gray-50 to-amber-50 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              >
                {/* Stars */}
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-amber-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-amber-200 flex items-center justify-center text-2xl mr-4">
                    {testimonial.image}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stats Section */}
          <div className="stats-section bg-gradient-to-r from-amber-700 to-orange-700 rounded-2xl p-6 sm:p-8 md:p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center text-white">
              <div>
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">500+</div>
                <div className="text-sm md:text-base text-amber-100">Happy Clients</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">15+</div>
                <div className="text-sm md:text-base text-amber-100">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">98%</div>
                <div className="text-sm md:text-base text-amber-100">Success Rate</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">1000+</div>
                <div className="text-sm md:text-base text-amber-100">Sessions Delivered</div>
              </div>
            </div>
          </div>

          {/* Video Testimonials Teaser */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">Want to hear more success stories?</p>
            <a
              href="#contact"
              className="inline-block bg-amber-700 text-white px-8 py-3 rounded-full font-semibold hover:bg-amber-800 transition-colors"
            >
              Watch Video Testimonials
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
