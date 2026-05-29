import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import About from "./components/About";
import Certificates from "./components/Certificates";

function App() {
  return (
    <div className="bg-[#050816] text-white min-h-screen">
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <About />
      <Certificates />
    </div>
  );
}

export default App;