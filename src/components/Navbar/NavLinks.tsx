type OutLink = {
  label: string
  href: string
}

type NavLinksProps = {
  links: OutLink[]
}

function NavLinks({ links }: NavLinksProps) {
  return (
    <ul className="nav-links">
      {links.map((link) => (
        <li key={link.label}>
          <a
            className="nav-links__link"
            href={link.href}
            target="_blank"
            rel="noreferrer"
          >
            {link.label}
            <svg
              className="nav-links__arrow"
              width="10"
              height="10"
              viewBox="0 0 10 10"
              aria-hidden="true"
            >
              <path
                d="M1 9L9 1M3 1h6v6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default NavLinks
