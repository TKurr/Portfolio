import { useState } from "react"
import { PROJECT_CATEGORIES, PROJECTS } from "../constants"

const ITEMS_PER_PAGE = 4
const CATEGORIES = ["All", ...Object.values(PROJECT_CATEGORIES)]
const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured)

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

  const updateQuery = (event) => {
    setQuery(event.target.value)
    setCurrentPage(1)
  }

  const selectCategory = (nextCategory) => {
    setCategory(nextCategory)
    setCurrentPage(1)
  }

  const goToPrevious = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1))
  }

  const goToNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
  }

  return (
    <section id="projects" className="flex flex-col border-b border-neutral-900 pb-4">
      <h2 className="my-12 text-center text-4xl text-purple-400">
        Tech <span className="text-neutral-300">Projects</span>
      </h2>

      <section className="mx-auto mb-10 w-full max-w-5xl" aria-labelledby="featured-projects-heading">
        <h3 id="featured-projects-heading" className="mb-4 text-lg font-semibold text-neutral-200">Featured projects</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {FEATURED_PROJECTS.map(({ title, description, link }) => (
            <article key={title} className="flex flex-col rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
              <h4 className="mb-2 font-semibold text-neutral-100">{title}</h4>
              <p className="mb-4 text-sm leading-relaxed text-neutral-300">{description}</p>
              {link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View source for ${title} on GitHub`}
                  className="mt-auto self-start text-sm text-purple-300 underline underline-offset-4 hover:text-purple-200"
                >
                  View source
                </a>
              ) : (
                <p className="mt-auto text-sm text-neutral-400">Private repository</p>
              )}
            </article>
          ))}
        </div>
      </section>

      <div className="mx-auto mb-8 w-full max-w-2xl">
        <h3 className="mb-3 text-lg font-semibold text-neutral-200">Browse projects</h3>
        <label className="sr-only" htmlFor="project-search">Search projects</label>
        <input
          id="project-search"
          type="search"
          value={query}
          onChange={updateQuery}
          placeholder="Search all projects…"
          className="w-full rounded-md border border-neutral-700 bg-neutral-900 px-4 py-2 text-neutral-100 placeholder:text-neutral-400 focus:border-purple-500 focus:outline-none"
        />
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {CATEGORIES.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={category === option}
              onClick={() => selectCategory(option)}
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

      <div>
        {currentProjects.map(({ title, image, imageAlt, illustration: Illustration, link, description, technologies }) => (
          <div key={title} className="mb-8 flex flex-wrap lg:justify-center">
            {(image || Illustration) && (
              <div className="mb-4 w-full lg:mb-0 lg:w-1/4 lg:pr-6">
                <div className="flex aspect-[16/10] w-full max-w-56 items-center justify-center overflow-hidden rounded-md bg-neutral-900">
                  {image ? (
                    <img
                      className="h-full w-full object-contain"
                      src={image}
                      alt={imageAlt ?? ""}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-purple-300">
                      <Illustration className="size-9" aria-hidden="true" />
                      <span className="text-xs text-neutral-400">Illustration</span>
                    </div>
                  )}
                </div>
              </div>
            )}
            <div className="w-full max-w-xl lg:w-3/4">
              {link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                    className="mb-2 text-2xl font-semibold hover:text-purple-300"
                >
                  {title}
                </a>
              ) : (
                <span className="text-2xl font-semibold">{title}</span>
              )}
              <p className="mb-4 text-neutral-400">{description}</p>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-neutral-900 px-2 py-1 text-sm font-medium text-purple-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 my-8">
          <button
            type="button"
            onClick={goToPrevious}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-purple-800 text-white rounded disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-white">Page {currentPage} of {totalPages}</span>
          <button
            type="button"
            onClick={goToNext}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-purple-800 text-white rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </section>
  )
}

export default Projects
