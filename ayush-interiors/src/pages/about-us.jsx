import Header from "@/Components/Header";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AboutUs() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 100,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  return (
    <>
      
      <section className="relative min-h-screen text-white overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: "url('/bg2.jpg')" }}
        ></div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-0"></div>

        {/* Main Content */}
        <div className="relative z-10 flex items-center justify-center min-h-screen px-6 py-24">
          <div
            className="max-w-4xl text-center bg-white/10 backdrop-blur-md rounded-xl p-10 shadow-2xl"
            data-aos="fade-up"
          >
            <h1 className="text-4xl font-bold mb-6 tracking-wide text-white">
              About Us
            </h1>
            <p className="text-lg leading-relaxed text-white text-semibold">
              Welcome to our world of design and innovation. We are passionate
              about creating elegant spaces that blend comfort, creativity, and
              functionality. With a dedicated team of professionals, we strive
              to bring your vision to life — whether it’s for your home,
              office, or dream space.
            </p>

            <p className="mt-6 text-white text-semibold">
              Our mission is to make your surroundings not only beautiful but
              meaningful. With years of experience and a keen eye for detail, we
              deliver tailor-made solutions that speak to your lifestyle.
            </p>

            <p className="mt-6 italic text-white text-semibold">
              "Design is not just what it looks like and feels like. Design is
              how it works." — Steve Jobs
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
