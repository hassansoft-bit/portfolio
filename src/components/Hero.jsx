import React from "react";
import "../index.css";
import profile from "../assets/profile.jpg";

const Hero = () => {
  return (
    <section className="hero">
      <img 
        src={profile} 
        alt="HASSAN LAAMIRI" 
        className="profile-img" 
      />
      <h1>Hi, I’m HASSAN LAAMIRI</h1>
      <p>Junior Frontend Developer | React | JS | HTML/CSS</p>
      <button onClick={() => window.location="#projects"}>View Projects</button>
    </section>
  );
};

export default Hero;