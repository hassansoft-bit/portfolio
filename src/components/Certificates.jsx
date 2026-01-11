import React from "react";
import "../index.css";
import cert1 from "../assets/cert1.png"; // صور الشهادة


const certificates = [
  { title: "HTML & CSS", image: cert1 },
  
];

const Certificates = () => {
  return (
    <section id="certificates" className="certificates">
      <h2>Certificates</h2>
      <div className="cert-list">
        {certificates.map((c, i) => (
          <div key={i} className="cert-card">
            <img src={c.image} alt={c.title} />
            <h3>{c.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;