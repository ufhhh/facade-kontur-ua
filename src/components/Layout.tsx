import { Link, useRouterState } from '@tanstack/react-router'
import { ArrowDownRight, ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'
import { navigation, site } from '../data/site'

function Brand() {
  return (
    <Link className="brand" to="/" aria-label={`${site.name} — головна`}>
      <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
        <rect width="42" height="42" rx="5" fill="currentColor" />
        <path d="M10 33V17l11-8 11 8v16M21 9v24M15.5 13v20m11-20v20M8 33h26" fill="none" stroke="#171c23" strokeWidth="1.65" strokeLinejoin="round" />
      </svg>
      <span className="brand-text"><strong>ФАСАД<span>КОНТУР</span></strong><small>ФАСАДНІ ТА ВИСОТНІ РОБОТИ</small></span>
    </Link>
  )
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <div className="container header-inner">
        <Brand />
        <nav id="site-nav" className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Основна навігація">
          {navigation.map(({ to, label }) => (
            <Link key={to} to={to} activeOptions={{ exact: true }} activeProps={{ className: 'nav-active' }} onClick={() => setMenuOpen(false)}>{label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <div className="header-phones">
            <Phone size={17} aria-hidden="true" />
            <PhoneLinks />
          </div>
          <button type="button" ref={menuButton} className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-controls="site-nav" aria-expanded={menuOpen} aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'}>
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}

export function PhoneButton({ children, secondary = false, phone = 0 }: { children: ReactNode; secondary?: boolean; phone?: 0 | 1 }) {
  return <a className={`button${secondary ? ' button-secondary' : ''}`} href={site.phones[phone].href}><Phone size={17} aria-hidden="true" />{children}</a>
}

export function PhoneLinks({ className = '' }: { className?: string }) {
  return <div className={`phone-links ${className}`}>{site.phones.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}</div>
}

export function MobileCall() {
  return (
    <div className="mobile-call" aria-label="Швидкий зв’язок телефоном">
      <a href={site.phones[1].href}><span>Другий номер</span>{site.phones[1].label}</a>
      <a className="button" href={site.phones[0].href}><Phone size={17} aria-hidden="true" /><span>Зателефонувати<small>{site.phones[0].label}</small></span></a>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="site-footer dark">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand"><Brand /><p>{site.slogan}</p></div>
          <div><h2>Навігація</h2><nav aria-label="Навігація в підвалі">{navigation.map(({ to, label }) => <Link to={to} key={to}>{label}</Link>)}</nav></div>
          <div><h2>Телефони</h2><PhoneLinks /><a className="text-link" href={site.phones[0].href}>Зателефонувати зараз <ArrowUpRight size={17} aria-hidden="true" /></a></div>
        </div>
        <div className="footer-bottom"><span>© {site.name}</span><span>Ремонт швів та фасадів · Українською</span></div>
      </div>
    </footer>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow">{children}</span>
}

export function SectionHeading({ tag, title, children }: { tag: string; title: string; children?: ReactNode }) {
  return <div className="section-heading"><div><Eyebrow>{tag}</Eyebrow><h2>{title}</h2></div>{children && <div className="section-intro">{children}</div>}</div>
}

function imageUrl(name: string, width: number) {
  return `/.netlify/images?url=/img/${name}.webp&w=${width}&fm=webp&q=82`
}

export function SiteImage({ name, alt, sizes, priority = false, className, widths = [360, 640, 960, 1440] }: {
  name: string
  alt: string
  sizes: string
  priority?: boolean
  className?: string
  widths?: number[]
}) {
  return <img className={className} src={imageUrl(name, 640)} srcSet={widths.map((width) => `${imageUrl(name, width)} ${width}w`).join(', ')} sizes={sizes} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding={priority ? undefined : 'async'} />
}

export function Callout({ title = 'Маєте проблему з фасадом або міжпанельними швами?', text = 'Зателефонуйте нам — спеціаліст вислухає вас, відповість на запитання та підкаже оптимальний варіант вирішення проблеми.', tag = 'Потрібна консультація?', action }: {
  title?: string
  text?: string
  tag?: string
  action?: string
}) {
  return (
    <section className="callout" aria-label={tag}>
      <div className="container callout-inner">
        <div><Eyebrow>{tag}</Eyebrow><h2>{title}</h2><p>{text}</p></div>
        <div className="callout-actions">
          {action && <PhoneButton>{action}</PhoneButton>}
          <PhoneButton>{site.phones[0].label}</PhoneButton>
          <PhoneButton phone={1} secondary>{site.phones[1].label}</PhoneButton>
        </div>
        <ArrowDownRight className="callout-mark" strokeWidth={0.6} aria-hidden="true" />
      </div>
    </section>
  )
}

export function NotFoundPage() {
  return <section className="section container"><Eyebrow>404 · Сторінку не знайдено</Eyebrow><h1>Такої сторінки немає</h1><p>Ви можете повернутися на головну або зателефонувати нам.</p><Link className="text-link" to="/">На головну <ArrowUpRight size={17} aria-hidden="true" /></Link><PhoneLinks className="section-phones" /></section>
}
