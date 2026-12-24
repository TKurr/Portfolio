import { useState } from "react"
import { PROJECT_CATEGORIES, PROJECTS } from "../constants"

const ITEMS_PER_PAGE = 4
const CATEGORIES = ["All", ...Object.values(PROJECT_CATEGORIES)]
const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured)

const renderThumbnail = (project, className) => {
  const { image, imageAlt, illustration: Illustration } = project

  if (!image && !Illustration) return null

  return (
    <div className={`flex items-center justify-center overflow-hidden bg-neutral-900 ${className}`}>
      {image ? (
        <img src={image} alt={imageAlt ?? ""} loading="lazy" decoding="async" className="size-full min-h-0 object-contain" />
      ) : (
        <div className="flex flex-col items-center gap-2 p-2 text-purple-300">
          <Illustration className="size-9" aria-hidden="true" />
          <span className="text-xs text-neutral-400">Illustration</span>
        </div>
      )}
    </div>
  )
}

const Projects = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")

  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  const isBrowsing = terms.length === 0 && category === "All"
  const filteredProjects = PROJECTS.filter(({ title, description, technologies, categories, featured }) => {
    if (isBrowsing && featured) return false
    if (category !== "All" && !categories.includes(category)) return false

    const searchableText = [title, description, ...technologies, ...categories].join(" ").toLowerCase()
    return terms.every((term) => searchableText.includes(term))
  })
  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentProjects = filteredProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  return (
    <section id="projects" data-reveal className="site-section section-spacing flex flex-col">
      <h2 className="section-heading mb-8">
        <span className="text-purple-400">Tech</span> Projects
      </h2>

      <section className="mb-10 w-full max-w-5xl" aria-labelledby="featured-projects-heading">
        <h3 id="featured-projects-heading" className="item-heading mb-4">Featured projects</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {FEATURED_PROJECTS.map((project) => (
            <article key={project.title} className="flex flex-col overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/60">
              {renderThumbnail(project, "aspect-[2/1] border-b border-neutral-800")}
              <div className="flex flex-1 flex-col p-4">
                <h4 className="item-heading mb-2">{project.title}</h4>
                <p className="item-copy mb-4">{project.description}</p>
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View source for ${project.title} on GitHub`}
                    className="mt-auto self-start text-sm text-purple-300 underline underline-offset-4 hover:text-purple-200"
                  >
                    View source
                  </a>
                ) : (
                  <p className="mt-auto text-sm text-neutral-400">Private repository</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="mb-8 w-full max-w-2xl">
        <h3 className="item-heading mb-3">Browse projects</h3>
        <label className="sr-only" htmlFor="project-search">Search projects</label>
        <input
          id="project-search"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setCurrentPage(1)
          }}
          placeholder="Search all projects…"
          className="w-full rounded-md border border-neutral-700 bg-neutral-900 px-4 py-2 text-neutral-100 placeholder:text-neutral-400 focus:border-purple-500"
        />
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {CATEGORIES.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={category === option}
              onClick={() => {
                setCategory(option)
                setCurrentPage(1)
              }}
              className={`rounded-md px-3 py-1 text-sm ${
                category === option ? "bg-purple-800 text-white" : "bg-neutral-900 text-neutral-300 hover:bg-neutral-800"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-neutral-400" role="status">
          {filteredProjects.length === 0
            ? "No projects match your search and category."
            : `${filteredProjects.length}${isBrowsing ? " more" : ""} ${filteredProjects.length === 1 ? "project" : "projects"}`}
        </p>
      </div>

      <div className="w-full max-w-5xl">
        {currentProjects.map((project) => (
          <article key={project.title} className="mb-8 flex flex-wrap last:mb-0 lg:gap-x-6">
            {(project.image || project.illustration) && (
              <div className="mb-4 w-full lg:mb-0 lg:w-56 lg:shrink-0">
                {renderThumbnail(project, "aspect-[16/10] w-full max-w-56 rounded-md")}
              </div>
            )}
            <div className="w-full max-w-xl lg:flex-1">
              <h4 className="item-heading mb-2">
                {project.link ? (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover:text-purple-300">
                    {project.title}
                  </a>
                ) : project.title}
              </h4>
              <p className="item-copy mb-4">{project.description}</p>
              <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                {project.technologies.map((tech) => (
                  <li key={tech} className="rounded-md bg-neutral-900 px-2 py-1 text-sm font-medium text-purple-300">{tech}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {totalPages > 1 && (
        <nav className="mt-8 flex items-center gap-3" aria-label="Project pages">
          <button type="button" onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1} className="page-button">
            Previous
          </button>
          <span className="text-sm text-neutral-300" aria-live="polite">Page {currentPage} of {totalPages}</span>
          <button type="button" onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === totalPages} className="page-button">
            Next
          </button>
        </nav>
      )}
    </section>
  )
}

export default Projects
