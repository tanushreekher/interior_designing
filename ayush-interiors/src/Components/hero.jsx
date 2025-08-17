import BackgroundVideo from "./BackgroundVideo";

export default function Hero() {
  return (
    <BackgroundVideo>
      <div className="h-screen flex flex-col justify-center items-center text-white text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold">Welcome to Ayush Interiors</h1>
        <p className="mt-4 text-lg md:text-xl">Transforming Spaces, Elevating Lifestyles!</p>

        <div className="mt-6">
          <button className="bg-white/50 text-black px-6 py-3 rounded-full hover:bg-white/80 transition duration-300">
            Our Projects
          </button>
        </div>

        <div className="flex flex-col items-center mt-8 text-white">
          {/* Numbers on top */}
          <div className="flex flex-wrap justify-center gap-x-20 gap-y-4">
            <div className="text-center">
              <h2 className="font-bold text-4xl sm:text-5xl">1000+</h2>
            </div>
            <div className="text-center">
              <h2 className="font-bold text-4xl sm:text-5xl">900+</h2>
            </div>
          </div>

          {/* Labels below in one line */}
          <div className="flex justify-center gap-x-20 mt-2 text-sm sm:text-base font-semibold">
            <p>Happy Customers</p>
            <p>Completed Sites</p>
          </div>
        </div>


      </div>
    </BackgroundVideo>
  );
}
