"use client"
import { useKeenSlider } from "keen-slider/react"
import "keen-slider/keen-slider.min.css"
import { motion } from "framer-motion"
import { Button } from "@medusajs/ui"
import React from "react"

const Hero2 = () => {
  const [sliderRef, slider] = useKeenSlider({
    loop: true,
    mode: "free-snap",
    slides: { perView: 1 },
  })

  // Autoplay effect
  React.useEffect(() => {
    if (!slider) return
    const interval = setInterval(() => {
      slider.current?.next()
    }, 3000)
    return () => clearInterval(interval)
  }, [slider])

  return (
    <section className="relative w-full h-[80vh] overflow-hidden">
      {/* Image Slider */}
      <div ref={sliderRef} className="keen-slider h-full">
        <div className="keen-slider__slide">
          <img
            src="https://img.freepik.com/free-photo/kids-with-apples-standing-school-corridor_23-2147848714.jpg?semt=ais_hybrid&w=740&q=80"
            alt="School Uniform 1"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="keen-slider__slide">
          <img
            src="https://media.istockphoto.com/id/1092204474/photo/primary-school-kids-standing-in-a-row-on-a-walkway-outside-their-school-smiling-to-camera-low.jpg?s=612x612&w=0&k=20&c=PmAMgB8_vsyforEXb99zw1BWeQkwks4RvGFTzZ1VBXQ="
            alt="School Uniform 2"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="keen-slider__slide">
          <img
            src="https://img.freepik.com/premium-photo/happy-kids-elementary-school_53876-70311.jpg?semt=ais_hybrid&w=740&q=80"
            alt="School Uniform 3"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Overlay content */}
      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white text-4xl md:text-6xl font-bold drop-shadow-lg"
        >
          Elevate Your School Style
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-4 text-white/90 text-lg md:text-xl max-w-2xl"
        >
          Discover premium school uniforms designed for comfort, durability, and
          modern elegance.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-6 flex gap-4"
        >
          <Button variant="primary" size="large">
            Shop Now
          </Button>
          <Button variant="secondary" size="large">
            Learn More
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero2;
