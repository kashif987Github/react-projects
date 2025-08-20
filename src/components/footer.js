 
// import React from "react";
// import "../App.css";

// function Footer() {
//   const logoSrc = process.env.PUBLIC_URL + "/logo-193.png"; // put your logo in public/

//   return (
//     <footer className="footer">
//       <div className="footer-inner">
//         {/* Left Section - Logo & Newsletter */}
//         <div className="footer-brand">
//           <img src={logoSrc} alt="Logo" className="footer-logo-img" />
//           <h2 className="footer-logo-text">Tala Prattoy</h2>
//           <p className="footer-desc">
//             Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed do
//             eiusmod tempor incididunt ut labore et.
//           </p>

//           <h4 className="newsletter-title">Join Newsletters</h4>
//           <div className="newsletter-box">
//             <input
//               type="email"
//               placeholder="Insert your mail here"
//               className="newsletter-input"
//             />
//             <button className="newsletter-btn">➝</button>
//           </div>
//         </div>

//         {/* Product */}
//         <div className="footer-col">
//           <h4>Product</h4>
//           <ul>
//             <li>Movies</li>
//             <li>TV Show</li>
//             <li>Videos</li>
//           </ul>
//         </div>

//         {/* Media Group */}
//         <div className="footer-col">
//           <h4>Media Group</h4>
//           <ul>
//             <li>Nice Studio</li>
//             <li>Nice News</li>
//             <li>Nice TV</li>
//           </ul>
//         </div>

//         {/* Sitemap */}
//         <div className="footer-col">
//           <h4>Sitemap</h4>
//           <ul>
//             <li>About</li>
//             <li>Careers</li>
//             <li>Press</li>
//           </ul>
//         </div>

//         {/* Contact */}
//         <div className="footer-col contact">
//           <h4>Contact</h4>
//           <p>📞 +271 386-647-3637</p>
//           <p>✉️ ourstudio@hello.com</p>
//           <p>📍 8819 Ohio St. South Gate,<br />California 90280</p>
//         </div>
//       </div>

//       {/* Bottom copyright */}
//       <div className="footer-bottom">
//         <p>
//           Copyright © 2024 massArt. Designed & Developed Ethically by Ethical
//           Den
//         </p>
//       </div>
//     </footer>
//   );
// }

// export default Footer;


import React from "react";
import "../App.css";

function Footer() {
  const logoSrc = process.env.PUBLIC_URL + "/logo-193.png"; // put logo in public/logo-193.png

  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* Left Section - Logo + Title + Desc + Newsletter */}
        <div className="footer-brand">
          <img src={logoSrc} alt="Logo" className="footer-logo-img" />
          {/* <h2 className="footer-logo-text">Tala Prattoy</h2> */}
          <p className="footer-desc">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et.
          </p>

          <h4 className="newsletter-title">Join Newsletters</h4>
          <div className="newsletter-box">
            <input
              type="email"
              placeholder="Insert your mail here"
              className="newsletter-input"
            />
            <button className="newsletter-btn">➝</button>
          </div>
        </div>

        {/* Product */}
        <div className="footer-col">
          <h4>Product</h4>
          <ul>
            <li>Movies</li>
            <li>TV Show</li>
            <li>Videos</li>
          </ul>
        </div>

        {/* Media Group */}
        <div className="footer-col">
          <h4>Media Group</h4>
          <ul>
            <li>Nice Studio</li>
            <li>Nice News</li>
            <li>Nice TV</li>
          </ul>
        </div>

        {/* Sitemap */}
        <div className="footer-col">
          <h4>Sitemap</h4>
          <ul>
            <li>About</li>
            <li>Careers</li>
            <li>Press</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col contact">
          <h4>Contact</h4>
          <p>📞 +271 386-647-3637</p>
          <p>✉️ ourstudio@hello.com</p>
          <p>
            📍 8819 Ohio St. South Gate,
            <br />
            California 90280
          </p>
        </div>
      </div>

       <div className="footer-bottom">
        <p>
          Copyright © 2024 massArt. Designed & Developed Ethically by Ethical
          Den
        </p>
      </div>
    </footer>
  );
}

export default Footer;
