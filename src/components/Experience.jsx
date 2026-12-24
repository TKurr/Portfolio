import { useState } from "react"
import { LuChevronDown } from "react-icons/lu"
import { EXPERIENCES } from "../constants"

const currentRoles = EXPERIENCES.filter(({ year }) => year === "Present")
const earlierRoles = EXPERIENCES.filter(({ year }) => year !== "Present")
const ROLES_PER_PAGE = 5
const earlierPageCount = Math.ceil(earlierRoles.length / ROLES_PER_PAGE)

const renderRole = ({ year, role, company, description }) => (
  <li key={`${year}-${role}-${company}`} className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4">
    <p className="text-sm text-violet-200">{year}</p>
    <div>
      <h3 className="item-heading">{role}</h3>
      <p className="mt-0.5 text-sm text-slate-300">{company}</p>
      {description && <p className="item-copy mt-2 max-w-2xl">{description}</p>}
    </div>
  </li>
)

const Experience = () => {
  const [page, setPage] = useState(1)
  const start = (page - 1) * ROLES_PER_PAGE
  const visibleEarlierRoles = earlierRoles.slice(start, start + ROLES_PER_PAGE)

  return (
    <section id="experience" data-reveal className="site-section section-spacing section-divider grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <h2 className="section-heading">Experience</h2>
      <div>
        <ul className="divide-y divide-white/10">{currentRoles.map(renderRole)}</ul>
        <details className="group mt-3 border-t border-white/10">
          <summary className="inline-link mt-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            Earlier experience <LuChevronDown className="group-open:rotate-180" aria-hidden="true" />
          </summary>
          <ul className="mt-3 divide-y divide-white/10">{visibleEarlierRoles.map(renderRole)}</ul>
          {earlierPageCount > 1 && (
            <nav className="mt-4 flex flex-wrap items-center gap-3" aria-label="Earlier experience pages">
              <button className="page-button" type="button" disabled={page === 1} onClick={() => setPage(page - 1)}>
                Previous
              </button>
              <span className="text-sm text-neutral-300" aria-live="polite">Page {page} of {earlierPageCount}</span>
              <button className="page-button" type="button" disabled={page === earlierPageCount} onClick={() => setPage(page + 1)}>
                Next
              </button>
            </nav>
          )}
        </details>
      </div>
    </section>
  )
}

export default Experience
