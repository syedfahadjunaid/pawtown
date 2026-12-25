import { Link, NavLink } from 'react-router-dom'
import { useTheme } from '../hooks'
import { Icon, type IconName } from './Icon'

const LINKS: { to: string; label: string; icon: IconName; end?: boolean }[] = [
  { to: '/', label: 'Home', icon: 'home', end: true },
  { to: '/pets', label: 'Pets', icon: 'paw' },
  { to: '/chat', label: 'Chat', icon: 'chat' },
  { to: '/care', label: 'Care', icon: 'book' },
  { to: '/quiz', label: 'Quiz', icon: 'sparkle' },
]

/** Top bar on wide screens, plus a bottom tab bar on phones. */
export function Nav() {
  const [theme, toggleTheme] = useTheme()
  const dark = theme === 'dark'
  return (
    <>
      <header className="nav">
        <div className="wrap">
          <div className="nav__bar">
            <Link to="/" className="brand" aria-label="Pawtown home">
              <span className="brand__mark">
                <Icon name="paw" />
              </span>
              Pawtown
            </Link>
            <nav className="nav__links" aria-label="Main">
              {LINKS.map((link) => (
                <NavLink key={link.to} to={link.to} end={link.end} className="nav__link">
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <Link to="/add" className="btn btn--sm btn--mint nav__add" aria-label="Add your pet">
              <Icon name="plus" />
              <span>Add your pet</span>
            </Link>
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-pressed={dark}
              aria-label="Nap-time theme"
              title={dark ? 'Switch to the day theme' : 'Switch to the nap-time theme'}
            >
              <Icon name={dark ? 'sun' : 'moon'} />
            </button>
          </div>
        </div>
      </header>

      <nav className="tabbar" aria-label="Main (bottom bar)">
        {LINKS.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.end}>
            <Icon name={link.icon} />
            {link.label}
          </NavLink>
        ))}
      </nav>
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__paws" aria-hidden="true">
          <Icon name="paw" />
          <Icon name="paw" />
          <Icon name="paw" />
        </div>
        <p>Pawtown is a made-up town, and its residents are cartoons with big opinions.</p>
        <p>The care guides are general information, not veterinary advice.</p>
      </div>
    </footer>
  )
}
