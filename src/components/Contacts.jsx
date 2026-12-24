import { LuArrowUpRight } from "react-icons/lu"
import { CONTACT } from "../constants"

const Contacts = () => (
  <footer id="contact" data-reveal className="site-section section-spacing section-divider">
    <div className="site-container flex flex-wrap items-end justify-between gap-6">
      <div>
        <h2 className="section-heading">Get in <span className="text-purple-400">touch</span></h2>
        <a className="inline-link mt-3 break-all" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        <p className="mt-1 text-sm text-neutral-400">{CONTACT.phoneNo}</p>
      </div>
      <div>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          <li><a className="inline-link" href="https://github.com/TKurr">GitHub <LuArrowUpRight aria-hidden="true" /></a></li>
          <li><a className="inline-link" href="https://www.linkedin.com/in/theo-kurniady/">LinkedIn <LuArrowUpRight aria-hidden="true" /></a></li>
          <li><a className="inline-link" href="https://www.instagram.com/theo_kurr/">Instagram <LuArrowUpRight aria-hidden="true" /></a></li>
        </ul>
        <p className="mt-3 text-xs text-neutral-400">
          Last updated <time dateTime="2026-12-24">December 24, 2026</time>
        </p>
      </div>
    </div>
  </footer>
)

export default Contacts
