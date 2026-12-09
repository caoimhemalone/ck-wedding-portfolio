import { useState } from 'react'

const links = [
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About', href: '/about' },
  { label: 'Packages', href: '/packages' },
  { label: 'Contact', href: '/contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 flex w-full flex-wrap items-center justify-between gap-3 border-b border-sandstone-ivory bg-full-white px-4 py-2 text-neutral-coffee shadow-xs md:px-12">
        <a
          href="/"
          aria-label="CK Photography home"
          className="flex items-center text-neutral-coffee"
        >
          <img src="/ck_icon.svg" alt="CK Photography" className="h-16 w-auto" />
        </a>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-neutral-coffee transition hover:bg-sandstone-ivory/35 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-coffee md:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex w-6 flex-col gap-[6px]" aria-hidden="true">
            <span className={`h-px w-full bg-current transition-transform ${menuOpen ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`h-px w-full bg-current transition-transform ${menuOpen ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </span>
        </button>

        <nav aria-label="Main navigation" className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-1 border-b border-sandstone-ivory bg-full-white px-6 py-4 text-sm uppercase tracking-[0.2em] text-muted-neutral-coffee shadow-xs [&_a:hover]:text-camouflage-brown md:static md:ml-auto md:flex md:flex-row md:flex-wrap md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-coffee md:py-0"
            >
              {label}
            </a>
          ))}
        </nav>
    </header>
  )
}

export default Navbar
