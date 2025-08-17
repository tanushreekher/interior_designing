import Header from "@/Components/Header";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function BalconyGallery() {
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
      <Header />
      <section className="text-gray-100 body-font relative min-h-screen overflow-y-auto">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: "url('/bg.jpg')",
          }}
        ></div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-0"></div>

        {/* Main Content */}
        <div className="relative z-10 container px-5 py-24 mx-auto">
          <div className="flex flex-col text-center w-full mb-20">
            <h1
              className="sm:text-4xl text-3xl font-bold title-font mb-4 bg-white/20 px-4 py-2 rounded-md w-fit mx-auto text-white"
              data-aos="fade-down"
            >
              Balcony Gallery
            </h1>
            <p
              className="lg:w-2/3 mx-auto leading-relaxed text-base text-white bg-white/10 px-4 py-2 rounded-md"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Discover modern balcony designs blending style, relaxation, and inspiration for your peaceful outdoor space.
            </p>
          </div>

          <div className="flex flex-wrap -m-4">
            {[
              "balcony1.jpg",
              "balcony2.jpg",
              "balcony3.jpg",
              "balcony4.jpg",
              "balcony5.jpg",
              "balcony6.jpeg",
            ].map((img, index) => (
              <div
                key={index}
                className="lg:w-1/3 sm:w-1/2 p-4"
                data-aos="zoom-in-up"
                data-aos-delay={index * 100}
              >
                <div className="relative h-[400px] rounded-lg overflow-hidden shadow-2xl group">
                  <img
                    alt={`gallery-${index}`}
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition duration-500 ease-in-out"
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
