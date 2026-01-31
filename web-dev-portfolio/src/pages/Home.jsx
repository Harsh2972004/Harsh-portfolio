import About from "../sections/About";
import Hero from "../sections/Hero";

const Home = () => {
  return (
    <main className="flex flex-col gap-4">
      <Hero />
      <About />
    </main>
  );
};

export default Home;
