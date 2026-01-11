import React from "react";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates"; // ✅ استدعاء صحيح
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import "./index.css";

function App() {
  return (
    <div className="App">
      <Hero />
      <Projects />
      <Certificates />  {/* هنا زدنا Component */}
      <Skills />
      <Contact />
    </div>
  );
}

export default App;
