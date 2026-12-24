import { HERO_CONTENT } from "../constants"
import profilePic from "../assets/about.jpeg"

const Hero = () => (
  <section id="top" data-reveal className="site-section hero-viewport flex flex-col justify-center border-b border-neutral-900 py-8 sm:py-12">
    <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-10 lg:gap-14">
      <div>
        <h1 className="text-[clamp(2.5rem,5.5vw,4rem)] font-light leading-tight tracking-tight text-neutral-100">
          Theo Kurniady
        </h1>
        <p className="mt-3 text-xl leading-snug text-purple-300 sm:text-2xl">Software Engineer Intern at GDP Labs</p>
        <p className="mt-2 text-base text-neutral-300">Lab Assistant at ITB · Informatics Engineering Undergraduate</p>
        <p className="item-copy mt-5 max-w-lg">{HERO_CONTENT}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a href="#projects" className="page-button">View projects</a>
          <a href="#contact" className="inline-link">Contact me</a>
        </div>
      </div>
      <img
        className="aspect-[4/3] w-full max-w-md rounded-2xl object-cover object-[50%_40%] md:max-w-none"
        src={profilePic}
        width="640"
        height="640"
        alt="Theo Kurniady leaning on a railing outdoors"
        fetchPriority="high"
      />
    </div>
  </section>
)

export default Hero
