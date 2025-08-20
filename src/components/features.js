import React from 'react'

export default function Features(){
  const durgaArt = process.env.PUBLIC_URL + '/image/durgapuja-art.png'
  const watchArtist = process.env.PUBLIC_URL + '/image/watch-artist.png'
  const encourgeCraft = process.env.PUBLIC_URL + '/image/encourge-craft.png'
  const promotionIllustration = process.env.PUBLIC_URL + '/image/promotion-illustration.png'

  return (
    <section className="features-section" id="features">
      <div className="features-inner">
        <header className="features-header">
          <h2>Objective & features</h2>
          <p>Learning provides the environment and inspiration to create art and exhibit that brings people together to build connections to community.</p>
        </header>

        <div className="features-grid">
          <article className="feature-card">
            <div className="card-media">
              <img src={durgaArt} alt="Durga Puja Art 2024" />
              <div className="card-overlay">
                <h3><span className="accent">Durga Puja Art 2024</span></h3>
                <p className="overlay-desc">Tala Prattoy, endeavouring towards global art forever, projects this year's Durga Puja Art as celebrating the journey of a Durga Puja Artist.</p>
              </div>
            </div>
          </article>

          <article className="feature-card">
            <div className="card-media">
              <img src={watchArtist} alt="Watch Art with Artist" />
              <div className="card-overlay">
                <h3><span className="accent">Watch Art with Artist</span></h3>
                <p className="overlay-desc">2024 introduces a never-seen-before guided walkthrough in Tala Prattoy Durga Puja Art venue where visitors may, in groups, see the artworks through a smooth walk with a guide.</p>
              </div>
            </div>
          </article>

          <article className="feature-card highlight">
            <div className="card-media">
              <img src={encourgeCraft} alt="Encouraging Craftsmanship" />
              <div className="card-overlay">
                <h3><span className="accent">Encouraging Craftsmanship</span></h3>
                <p className="overlay-desc">Learning provides the environment and inspiration to create and exhibit that brings people together to build connections to community.</p>
              </div>
            </div>
          </article>

          <article className="feature-card">
            <div className="card-media">
              <img src={promotionIllustration} alt="Promotion of Installation Art" />
              <div className="card-overlay">
                <h3><span className="accent">Promotion of Installation Art</span></h3>
                <p className="overlay-desc">Installation Art is an artistic genre of multi-dimensional works which are generally site-specific. It’s aim - to see a generation of exquisite artists to emerge.</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
