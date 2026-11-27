
import { useState } from 'react'
import Navbar from '../components/shared/Navbar'
import Button from '../components/ui/Button'

function LandingPage() {

    const[showWelcome, setShowWelcome]=useState(false)
  return (
    <div className='landing-page'>
        <Navbar/>
        <main>
            <section className='hero'>
                <p className='hero__eyebrow'>BUILD TOGETHER</p>

                <h1>
                    Your team's workspace for better collaboration
                </h1>

                <p className='hero__description' id='get-started'>
                    Organize projects, share code, manage notes, and use AI
                    to work smarter with your team.    
                </p>
                <Button onClick={()=>setShowWelcome(!showWelcome)}>
                    {showWelcome ? "Close message":"Get Started" }
                </Button>
                {
                    showWelcome && (
                        <p className='hero__message' role='status'>Welcome to Tantu ! Your workspace is coming soon</p>
                    )
                }


                <Button variant="secondary" onClick={()=>{
                    document.getElementById('features')?.scrollIntoView({

                        behavior: 'smooth',

                    })

                }}>
                    Explore features

                </Button>
                
                
            </section>
        </main>

        <section className="features" id="features">
          <h2>Everything your team needs</h2>

          <div className="features__grid">
            <article className="feature-card">
              <h3>Project Management</h3>
              <p>Organize projects and collaborate with your team.</p>
            </article>

            <article className="feature-card">
              <h3>Smart Notes</h3>
              <p>Keep technical notes and ideas in one workspace.</p>
            </article>

            <article className="feature-card">
              <h3>AI Assistant</h3>
              <p>Understand code and improve documentation with AI.</p>
            </article>
          </div>
        </section>

        <section className="about" id="about">
          <h2>Built for developers</h2>
          <p>
            One workspace for projects, knowledge, and AI-powered
            productivity.
          </p>
        </section>


    </div>
  )
}

export default LandingPage
