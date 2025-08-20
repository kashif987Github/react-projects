import React from 'react'

export default function Award(){
  const twin = process.env.PUBLIC_URL + '/image/twins-Durga.png'
  const mass = process.env.PUBLIC_URL + '/image/massart.png'

  return (
    <section className="award-section" id="award">
      <div className="award-hero">
        <img src={twin} alt="Twin Durga" />
        <button className="play-btn large">▶</button>
      </div>

      <div className="award-inner">
        <h2 className="award-title">Award</h2>
        <p className="award-desc">Learning provides the environment and inspiration to create and exhibit that brings people together to build connections to community.</p>

        <div className="sponsors">
          <img src={mass} alt="massArt" />
          <img src={mass} alt="massArt" />
          <img src={mass} alt="massArt" />
          <img src={mass} alt="massArt" />
          <img src={mass} alt="massArt" />
        </div>
      </div>

      <aside className="advertise">
        <div className="advertise-inner">
          <h3>Advertise <strong>With Us</strong></h3>
          <p>Take Prattoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art and art installations interpreting the formative stages of the festival.</p>
          <a className="apply-btn" href="#apply">Apply Now</a>
        </div>
      </aside>
    </section>
  )
}
