import React, { useRef, useState, useEffect } from 'react'

export default function About(){
  const human = process.env.PUBLIC_URL + '/image/human-skleton.png'
  const red = process.env.PUBLIC_URL + '/image/red-bulb.png'
  const kali = process.env.PUBLIC_URL + '/image/kali-mata.png'

  const textRef = useRef(null)
  const [textHeight, setTextHeight] = useState(0)

  useEffect(() => {
    function update() {
      if (textRef.current) setTextHeight(textRef.current.offsetHeight)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <section className="about-section" id="about">
      <div className="about-inner">
        <div className="about-text" ref={textRef}>
          <h2>About <strong>Tala</strong></h2>
          <p className="about-paragraph">
            Tala Prattoy upholds the art aspects of Durga Puja. Essence of creativity combining the tools and methods of art
            and art installations interpreting the formative stages of the festival. Tala Prattoy's work emphasis has always
            been on Durga Puja as a specific art genre where the public space is being transformed into an art venue. We are
            committed to make that art global.
          </p>
        </div>

        <div className="visual-top" style={{height: textHeight ? `${textHeight}px` : 'auto'}}>
          <img src={human} alt="human skleton" />
        </div>

        {/* bottom-left: red bulb under the about text */}
        <div className="bottom-left">
          <img src={red} alt="red bulb" />
        </div>

        {/* bottom-right: kali mata under the human skeleton */}
        <div className="bottom-right">
          <img src={kali} alt="kali mata" />
        </div>
      </div>
    </section>
  )
}
