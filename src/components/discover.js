import React from 'react'

export default function Discover(){
  const video = process.env.PUBLIC_URL + '/image/video-image.png'

  return (
    <section className="discover-section">
      <div className="discover-inner">
        <div className="discover-media">
          <div className="video-placeholder">
            <img src={video} alt="video placeholder" />
            <button className="play-btn" aria-label="Play video">▶</button>
          </div>
        </div>

        <div className="discover-text">
          <h2>Discover <strong>Tala</strong></h2>
          <p>
            Tala Prattoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art
            and art installations interpreting the formative stages of the festival. Tala Prattoy's work emphasis has always
            been on Durga Puja as a specific art genre where the public space is being transformed into an art venue.
          </p>
        </div>
      </div>

      <div className="stats-bar">
        <div className="stats-inner">
          <div className="stats-left">
            <h3>Lorem <strong>Ipsum</strong></h3>
            <p> TALA PRATTOY upholds the art aspects of Durga Puja.</p>
          </div>

          <div className="stats-right">
            <div className="stat">
              <div className="num">500K+</div>
              <div className="label">Existing Partnerships</div>
            </div>
            <div className="stat">
              <div className="num">5M</div>
              <div className="label">Existing Partnerships</div>
            </div>
            <div className="stat">
              <div className="num">100K+</div>
              <div className="label">Existing Partnerships</div>
            </div>
            <div className="stat">
              <div className="num">5M</div>
              <div className="label">Award Winning</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
