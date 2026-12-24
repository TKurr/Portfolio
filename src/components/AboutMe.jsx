import aboutImg from "../assets/profile2.jpg"
import { ABOUT_TEXT } from "../constants"

const AboutMe = () => (
  <section id="about" data-reveal className="site-section section-spacing section-divider">
    <h2 className="section-heading mb-8">
      About <span className="text-purple-400">Me</span>
    </h2>
    <div className="flex flex-wrap">
      <div className="flex w-full justify-center lg:w-1/2 lg:p-8">
        <img className="h-auto w-full max-w-md rounded-2xl" src={aboutImg} width="1191" height="794" alt="Theo Kurniady in front of Mount Fuji" loading="lazy" />
      </div>
      <div className="flex w-full justify-center lg:w-1/2 lg:justify-start lg:p-8">
        <p className="item-copy my-2 max-w-xl py-6">{ABOUT_TEXT}</p>
      </div>
    </div>
  </section>
)

export default AboutMe
