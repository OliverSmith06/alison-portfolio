import BrowserWindow from './BrowserWindow'
import './Hero.css'

// Placeholder copy: replace with your own wording.
const HEADING = 'I craft digital products & thoughtful interactions.'

const CREDIT = {
  title: 'Graduate Computer Science Student',
  subtitle: 'University of Sydney',
}

function Hero() {
  return (
    <section className="hero">
      <BrowserWindow>
        <h1 className="hero__heading">{HEADING}</h1>

        <div className="hero__credit">
          <p className="hero__credit-title">{CREDIT.title}</p>
          <p className="hero__credit-subtitle">{CREDIT.subtitle}</p>
        </div>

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
