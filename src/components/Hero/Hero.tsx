import BrowserWindow from './BrowserWindow'
import './Hero.css'

// Placeholder copy: replace with your own wording.
const INTRO = {
  heading: "Hi, I'm Alison.",
  body: 'I design and build clean, thoughtful digital products, with a focus on clear interactions and the small details that make them feel right.',
}

const CREDIT = 'Graduate Computer Science student at the University of Sydney (USYD).'

function Hero() {
  return (
    <section className="hero">
      <BrowserWindow>
        <div className="hero__intro">
          <h1 className="hero__heading">{INTRO.heading}</h1>
          <p className="hero__body">{INTRO.body}</p>
        </div>

        <p className="hero__credit">{CREDIT}</p>

        <a className="hero__arrow" href="#next" aria-label="Scroll to next section">
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 4v15M6 13l6 6 6-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </BrowserWindow>
    </section>
  )
}

export default Hero
