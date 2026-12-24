import { useEffect } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import AboutMe from "./components/AboutMe"
import Experience from "./components/Experience"
import Projects from "./components/Projects"
import Contacts from "./components/Contacts"

const App = () => {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return

    const sections = document.querySelectorAll("[data-reveal]")
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        target.classList.toggle("section-outside", !isIntersecting)
      }
    }, { rootMargin: "-64px 0px -64px 0px" })

    sections.forEach((section) => {
      section.classList.add("section-motion", "section-outside")
      observer.observe(section)
    })

    return () => {
      observer.disconnect()
      sections.forEach((section) => section.classList.remove("section-motion", "section-outside"))
    }
  }, [])

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-slate-950">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="site-container">
        <Hero />
        <Projects />
        <Experience />
        <AboutMe />
      </main>
      <Contacts />
    </>
  )
}

export default App
