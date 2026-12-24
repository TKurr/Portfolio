import logo from "../assets/TKlogo.png"

const NAV_LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
]

const Navbar = () => (
  <header>
    <nav className="site-container flex min-h-[var(--header-height)] flex-wrap items-center justify-between gap-x-3 gap-y-1 py-3 sm:py-5" aria-label="Main">
      <a href="#top" aria-label="Theo Kurniady, back to top" className="shrink-0">
        <img className="h-auto w-10 sm:w-16" src={logo} alt="" width="2000" height="1252" />
      </a>
      <ul className="ml-auto flex flex-wrap items-center justify-end gap-x-3 text-sm text-neutral-300 sm:gap-x-6">
        {NAV_LINKS.map(({ href, label }) => (
          <li key={href}><a className="inline-block py-2 hover:text-purple-300" href={href}>{label}</a></li>
        ))}
      </ul>
    </nav>
  </header>
)

export default Navbar
