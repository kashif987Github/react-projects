// import React from "react";
// import "../App.css";

// function HeroSection() {
//   return (
//     <header className="hero">
//       <div className="hero-images">
//         <img src={process.env.PUBLIC_URL + "/herosec1.png"} alt="Hero 1" />
//         <img src={process.env.PUBLIC_URL + "/herosec2.png"} alt="Hero 2" />
//         <img src={process.env.PUBLIC_URL + "/herosec3.png"} alt="Hero 3" />
//         <img src={process.env.PUBLIC_URL + "/herosec4.png"} alt="Hero 4" />
//         <img src={process.env.PUBLIC_URL + "/herosec5.png"} alt="Hero 5" />
//       </div>
      
//     </header>
//   );
// }

// export default HeroSection;


import React from "react";
import "../App.css";

function HeroSection() {
  const base = process.env.PUBLIC_URL + "/image";
  const imgs = [
    `${base}/herosec1.png`,
    `${base}/herosec2.png`,
    `${base}/herosec3.png`,
    `${base}/herosec4.png`,
    `${base}/herosec5.png`,
  ];

  return (
    <header className="hero">
       <div className="hero-bg" aria-hidden="true">
        {imgs.map((src, i) => (
          <div
            key={i}
            className="hero-tile"
            style={{ backgroundImage: `url('${src}')` }}
          />
        ))}
      </div>

       <div className="hero-overlay">
        <h1 className="hero-title">Tala Prattoy</h1>
        <div className="hero-buttons">
          <a className="btn primary" href="#walkthrough">Art Walkthrough</a>
          <a className="btn outline" href="#entry">Privileged Entry</a>
        </div>
      </div>
    </header>
  );
}

export default HeroSection;
