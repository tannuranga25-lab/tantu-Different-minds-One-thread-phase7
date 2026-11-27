import React from 'react'

function Navbar() {
  return (
      <header className='navbar'>
        <a className='navbar__logo'  href="/" aria-label="Tantu home">
        Tantu<span>.</span>
        </a>

        <nav className='navbar__links' aria-label='Main navigation'>
            <a href="#features">Features</a>
            <a href="#about">About</a>

        </nav>

        <a  className='navbar__cta' href="#get-started">Get Started</a>

    </header>
  )
}

export default Navbar
