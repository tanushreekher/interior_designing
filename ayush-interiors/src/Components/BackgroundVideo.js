export default function BackgroundVideo({
  videoSrc = "/bg.mp4", // Default video source
  overlayOpacity = "30", // Default overlay opacity
  children,
}) {
  return (
    <>
      {/* Fixed Background Video */}
      <video
        className="fixed top-0 left-0 w-full h-full object-cover z-[-10]"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={videoSrc} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay on top of video */}
      <div className={`fixed top-0 left-0 w-full h-full bg-black/${overlayOpacity} z-[-5]`}></div>

      {/* Foreground Content */}
      <div className="relative z-10">
        {children}
      </div>
    </>
  );
}
