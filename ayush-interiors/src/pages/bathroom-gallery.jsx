import Header from "@/Components/Header";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function BedroomGallery() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 100,
      easing: "ease-in-out",
      once: false, // Animation happens every time on scroll
    });
  }, []);

  return (
    <>
      <Header />
      <section className="text-gray-600 body-font relative min-h-screen overflow-y-auto">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: "url('/bg.jpg')",
          }}
        ></div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm z-0"></div>

        {/* Main Content */}
        <div className="relative z-10 container px-5 py-24 mx-auto">
          <div className="flex flex-col text-center w-full mb-20">
            <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-gray-900 bg-white/60 px-4 py-2 rounded-md w-fit mx-auto">
              Bedroom Gallery
            </h1>
            <p className="lg:w-2/3 mx-auto leading-relaxed text-base text-gray-900 bg-white/70 px-4 py-1 rounded-md w-fit">
              Discover modern bedroom designs blending style, comfort, and inspiration for your dream sanctuary.
            </p>
          </div>

          <div className="flex flex-wrap -m-4">
            {[
              "bathroom1.webp",
              "bathroom2.jpg",
              "bathroom3.jpg",
              "bathroom4.jpg",
              "bathroom5.avif",
              "bathroom6.jpg",
            ].map((img, index) => (
              <div
                key={index}
                className="lg:w-1/3 sm:w-1/2 p-4"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="relative h-[400px] rounded-md overflow-hidden shadow-lg group">
                  <img
                    alt={`gallery-${index}`}
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition duration-300 ease-in-out"
                    src={img}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
