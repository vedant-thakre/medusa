"use client"
import { Button } from "@medusajs/ui"
import { useKeenSlider } from "keen-slider/react"
import {
  ShoppingBag,
  Star,
  Users,
  Award,
  ArrowRight,
  CheckCircle,
  Truck,
  Shield,
  Heart,
} from "lucide-react"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import "keen-slider/keen-slider.min.css"

const Hero = () => {
  const [scrollY, setScrollY] = useState(0)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const [sliderRef, slider] = useKeenSlider({
    loop: true,
    mode: "free-snap",
    slides: { perView: 1 },
  })

  // Autoplay effect
  useEffect(() => {
    if (!slider) return
    const interval = setInterval(() => {
      slider.current?.next()
    }, 5000)
    return () => clearInterval(interval)
  }, [slider])

  const testimonials = [
    {
      text: "Outstanding quality uniforms that last the entire school year. My daughter loves how comfortable they are!",
      author: "Sarah Johnson",
      role: "Parent, Greenwood Elementary",
    },
    {
      text: "Fast delivery and perfect fit every time. The customer service team is incredibly helpful with sizing.",
      author: "Michael Chen",
      role: "Parent, Oak Ridge High School",
    },
    {
      text: "Sustainable materials and ethical production - exactly what we look for as environmentally conscious parents.",
      author: "Emma Davis",
      role: "Parent, Riverside Academy",
    },
  ]

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-white min-h-screen">
      {/* Image Slider */}
      <section className="relative w-full h-[70vh] overflow-hidden p-6 lg:px-12">
        <div
          ref={sliderRef}
          className="keen-slider h-full rounded-2xl shadow-lg "
        >
          <div className="keen-slider__slide">
            <img
              src="https://img.freepik.com/free-photo/kids-with-apples-standing-school-corridor_23-2147848714.jpg?semt=ais_hybrid&w=740&q=80"
              alt="School Uniform 1"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="keen-slider__slide">
            <img
              src="https://media.istockphoto.com/id/1092204474/photo/primary-school-kids-standing-in-a-row-on-a-walkway-outside-their-school-smiling-to-camera-low.jpg?s=612x612&w=0&k=20&c=PmAMgB8_vsyforEXb99zw1BWeQkwks4RvGFTzZ1VBXQ="
              alt="School Uniform 2"
              className="w-full h-full object-cover bg-gradient-to-t from-black/70 via-black/30 to-transparent rounded-2xl"
            />
          </div>
          <div className="keen-slider__slide">
            <img
              src="https://img.freepik.com/premium-photo/happy-kids-elementary-school_53876-70311.jpg?semt=ais_hybrid&w=740&q=80"
              alt="School Uniform 3"
              className="w-full h-full bg-gradient-to-t from-black/70 via-black/30 to-transparent object-cover rounded-2xl "
            />
          </div>
          <div className="keen-slider__slide">
            <img
              src="https://media.istockphoto.com/id/1129067982/video/happy-primary-school-kids-in-uniforms-running-on-a-walkway-outside-their-school-building.jpg?s=640x640&k=20&c=V9GtnJEPTu5h-na5X48nntGUPFdt7YS-FLGHGzaAo4A="
              alt="School Uniform 3"
              className="w-full h-full bg-gradient-to-t from-black/70 via-black/30 to-transparent object-cover rounded-2xl "
            />
          </div>
          <div className="absolute inset-0 bg-black/50 rounded-2xl  p-6 lg:px-12"></div>
        </div>

        {/* Overlay content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-5xl sm:text-6xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fadeInUp delay-100">
            Premium School
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-300 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(0,255,200,0.4)]">
              Uniforms
            </span>
          </h1>

          <p className="text-xl sm:text-xl text-white max-w-3xl mx-auto mb-12 animate-fadeInUp delay-200">
            Quality that lasts, comfort that inspires. Trusted by over 500
            schools nationwide for durable, sustainable uniforms that keep
            students looking their best.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fadeInUp delay-300">
            <button className="group relative border-2 px-5 py-3 bg-gray-900 text-white rounded-xl font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative  flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                <span className="bg-gradient-to-r from-cyan-400 to-emerald-300 bg-clip-text group-hover:text-white text-transparent drop-shadow-[0_0_12px_rgba(0,255,200,0.4)]">
                  Shop Now
                </span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto animate-fadeInUp delay-400">
            <div className="text-center group hover:scale-105 transition-transform cursor-pointer">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-200 transition-colors">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">50K+</div>
              <div className="text-gray-600">Happy Students</div>
            </div>

            <div className="text-center group hover:scale-105 transition-transform cursor-pointer">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-emerald-200 transition-colors">
                <Award className="w-8 h-8 text-emerald-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">500+</div>
              <div className="text-gray-600">Partner Schools</div>
            </div>

            <div className="text-center group hover:scale-105 transition-transform cursor-pointer">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-yellow-200 transition-colors">
                <Star className="w-8 h-8 text-yellow-600 fill-yellow-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">4.9★</div>
              <div className="text-gray-600">Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Uniforms?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're committed to providing the highest quality school uniforms
              with unmatched service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow group">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Quality Guarantee
              </h3>
              <p className="text-gray-600">
                Premium materials that withstand daily wear and countless
                washes.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow group">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-200 transition-colors">
                <Truck className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Fast Delivery
              </h3>
              <p className="text-gray-600">
                Free shipping on orders over $75 with 2-3 day delivery
                nationwide.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow group">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-200 transition-colors">
                <CheckCircle className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Perfect Fit
              </h3>
              <p className="text-gray-600">
                Free alterations and easy exchanges to ensure the perfect fit.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow group">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-pink-200 transition-colors">
                <Heart className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Eco-Friendly
              </h3>
              <p className="text-gray-600">
                Sustainable materials and ethical manufacturing practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Parents Say
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by thousands of families nationwide
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-6 h-6 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              <blockquote
                key={currentTestimonial}
                className="text-xl md:text-2xl text-gray-700 mb-8 animate-fadeIn"
              >
                "{testimonials[currentTestimonial].text}"
              </blockquote>

              <div className="animate-fadeIn">
                <div className="font-semibold text-gray-900">
                  {testimonials[currentTestimonial].author}
                </div>
                <div className="text-gray-600">
                  {testimonials[currentTestimonial].role}
                </div>
              </div>

              {/* Testimonial Indicators */}
              <div className="flex justify-center gap-2 mt-8">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentTestimonial
                        ? "bg-blue-600"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-emerald-600 text-white">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of satisfied families and give your child the comfort
            and confidence they deserve.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors hover:scale-105 transform duration-200">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                <span>Browse Uniforms</span>
              </div>
            </button>

            <button className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all duration-200 hover:scale-105 transform">
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </section>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          0% {
            transform: translateY(30px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }

        .delay-100 {
          animation-delay: 0.1s;
          opacity: 0;
        }
        .delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
        }
        .delay-300 {
          animation-delay: 0.3s;
          opacity: 0;
        }
        .delay-400 {
          animation-delay: 0.4s;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}

export default Hero
