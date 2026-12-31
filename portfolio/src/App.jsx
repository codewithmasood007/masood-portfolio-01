
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import Projects from "./components/Projects";
import EngineeringHighlights from "./components/EngineeringHighlights";
import Skills from "./components/Skills";
import About from "./components/About";
import Achievements from "./components/Achievements";
import Education from "./components/Education";
import Contact from "./components/Contact";

function App() {
  return (
    <main
      id="top"
      className="min-h-screen bg-[#0B0B0F] text-[#F5F5F5]"
    >
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        <Navbar />
        <Profile />
        <Projects />
        <EngineeringHighlights />
        <Skills />
        <Achievements />
        <About />
        <Education />
        <Contact />
      </div>
    </main>
  );
}

export default App;
