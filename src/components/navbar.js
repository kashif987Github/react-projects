import React, { useState, useEffect } from 'react'

function Navbar() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY >= 50)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

     const logoSrc = process.env.PUBLIC_URL + '/logo-193.png'

    return (
        <nav className={scrolled ? 'nav active' : 'nav'}>
            <div className="nav-inner">
                <a className="logo" href="/">
                    <img src={logoSrc} alt="logo" style={{height: '48px'}} />
                </a>

                <ul className="menu">
                    <li><a href="#about">About</a></li>
                    <li><a href="#service">Service</a></li>
                    <li><a href="#album">Album</a></li>
                    <li><a href="#stories">Stories</a></li>
                    <li><a href="#blog">Blog</a></li>
                </ul>

                <a className="contact-btn" href="#contact">Contact Us</a>
            </div>
        </nav>
    )
}

export default Navbar