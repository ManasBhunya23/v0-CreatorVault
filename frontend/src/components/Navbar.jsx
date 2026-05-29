import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Link } from "react-router-dom"

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Features", to: "/#features" },
  { label: "How it Works", to: "/how-it-works" },
  { label: "Pricing", to: "/pricing" },
  { label: "FAQ", to: "/#faq" },
]

const linkClass = "text-sm text-brand-muted hover:text-white transition-colors duration-200"
const btnClass = "text-sm font-semibold px-5 py-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-pink text-white hover:opacity-90 transition-opacity"

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-brand-border bg-brand-dark/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link to="/" className="font-display text-2xl font-extrabold bg-gradient-to-r from-brand-purple to-brand-pink bg-clip-text text-transparent">
          CreatorVault
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link to={link.to} className={linkClass}>{link.label}</Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/login" className={linkClass}>Login</Link>
          <Link to="/register" className={btnClass}>Get Started</Link>
        </div>

        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-brand-border bg-brand-dark px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link key={link.label} to={link.to} className={linkClass} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 pt-2 border-t border-brand-border">
            <Link to="/login" className={linkClass}>Login</Link>
            <Link to="/register" className={btnClass + " text-center"}>Get Started</Link>
          </div>
        </div>
      )}
    </nav>
  )
}