const Hero = () => {
  return (
    <section className="hero">
      <span
        className="status-badge"
        aria-label="Available for opportunities"
        role="status"
      >
        <span className="relative h-2 w-2" aria-hidden="true">
          <span className="absolute inset-0 bg-green-400 motion-safe:animate-ping opacity-75 inline-flex h-full w-full rounded-full"></span>
          <span className="absolute inset-0 inline-flex h-2 w-2 rounded-full bg-green-500"></span>
        </span>
        Available for opportunities
      </span>
      <div className="flex flex-col items-center">
        <div className="w-max text-left">
          <h3 className=" md:text-2xl text-xl font-semibold">Hi, I'm Harsh</h3>
          <h1 className=" md:text-7xl text-5xl font-black text-center">
            Full Stack Web <br />
            Developer
          </h1>
        </div>
      </div>
      <p className=" text-sub-text text-center -mt-4">
        I build scalable MERN & GraphQL applications with clean UX and real
        authentication.
      </p>
      <div className="flex flex-col md:flex-row Items-center gap-6">
        <button className="px-14 py-4 text-white font-medium bg-accent-color hover:bg-accent-color-hover rounded-2xl text-base">
          View Projects
        </button>
        <button className="px-10 py-4 border border-sub-text rounded-xl">
          Get In Touch
        </button>
      </div>
    </section>
  );
};

export default Hero;
