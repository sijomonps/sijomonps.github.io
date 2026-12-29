'use client'

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa6'
import ResponsiveImage from '../common/ResponsiveImage'
import { projects, type Project } from '../../data/project'
import SceneAvatar from '../common/SceneAvatar'
import styles from './Projects.module.css'

function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false)
  const { title, technologies, liveUrl, githubUrl } = project
  const limit = technologies.slice(0, 3).join('').length > 24 ? 2 : 3
  const visible = expanded ? technologies : technologies.slice(0, limit)
  const techId = project.id + '-technologies'

  return (
    <article id={project.id} className={styles.card} data-project={project.id}>
      <a className={styles.cover} href={liveUrl} target="_blank" rel="noopener noreferrer"
        aria-label={`View ${title} live`}>
        <div className={styles.window}>
          <ResponsiveImage src={project.image} alt={project.imageAlt}
            sizes="(min-width: 1520px) 368px, (min-width: 1100px) 24vw, (min-width: 760px) 34vw, 74vw"
            draggable={false} />
        </div>
      </a>
      <div className={styles.details}>
        <p className={styles.category}>
          <span>{project.number}</span> {project.category}
          {project.storyUrl && (
            <a className={styles.story} href={project.storyUrl} aria-label={`Read the ${title} project story`}>
              Project story <FiArrowRight aria-hidden="true" />
            </a>
          )}
        </p>
        <div className={styles.titleRow}>
          <h3>
            <a href={liveUrl} target="_blank" rel="noopener noreferrer">
              {title} <FiArrowUpRight aria-hidden="true" />
            </a>
          </h3>
          {githubUrl && (
            <a className={styles.source} href={githubUrl} target="_blank" rel="noopener noreferrer"
              aria-label={`View ${title} source on GitHub`}>
              <FaGithub aria-hidden="true" />
            </a>
          )}
        </div>
        <p className={styles.description}>{project.description}</p>
        <div className={styles.stack} id={techId}>
          {visible.map(tech => <span key={tech}>{tech}</span>)}
          {technologies.length > limit && (
            <button type="button" aria-expanded={expanded} aria-controls={techId}
              aria-label={expanded ? `Show fewer technologies for ${title}` : `Show all technologies for ${title}`}
              onClick={() => setExpanded(!expanded)}>
              {expanded ? 'Less' : `+${technologies.length - limit}`}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const railRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const headingVisible = useInView(headingRef)
  const railVisible = useInView(railRef)
  const reduceMotion = useReducedMotion()
  const [position, setPosition] = useState({ first: 0, count: 1 })

  // Use the rendered card spacing so arrow clicks and touch snapping agree.
  const measure = useCallback(() => {
    const rail = railRef.current
    if (!rail) return
    const step = rail.children[1]?.getBoundingClientRect().left - rail.children[0].getBoundingClientRect().left
    if (!step) return
    const count = projects.length - Math.round((rail.scrollWidth - rail.clientWidth) / step)
    const first = Math.max(0, Math.min(projects.length - count, Math.round(rail.scrollLeft / step)))
    setPosition(prev => prev.first === first && prev.count === count ? prev : { first, count })
  }, [])

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    const observer = new ResizeObserver(measure)
    observer.observe(rail)
    observer.observe(rail.children[0])
    return () => observer.disconnect()
  }, [measure])

  const { first, count } = position
  const last = projects.length - count

  function goTo(index: number) {
    const rail = railRef.current
    if (!rail) return
    const card = rail.children[Math.max(0, Math.min(index, last))]
    const left = card.getBoundingClientRect().left - rail.children[0].getBoundingClientRect().left
    rail.scrollTo({ left, behavior: reduceMotion ? 'instant' : 'smooth' })
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.metaKey || event.ctrlKey) return
    const destinations: Record<string, number> = {
      ArrowLeft: first - 1, ArrowRight: first + 1, Home: 0, End: last,
    }
    if (!(event.key in destinations)) return
    event.preventDefault()
    event.currentTarget.focus({ preventScroll: true })
    goTo(destinations[event.key])
  }

  return (
    <section id="works" className={styles.works}
      aria-labelledby="works-heading">
      <div className={styles.heading} ref={headingRef} data-visible={headingVisible}>
        <h2 id="works-heading"><span>My</span> Works</h2>
        <p className={styles.intro}>
          <strong>
            <span>Real</span>{' '}<span>client</span>{' '}<span>work.</span>
            <svg viewBox="0 0 220 36" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1" d="M3 30 Q74 20 190 26 Q187 27 132 32" />
              <path pathLength="1" d="M201 11l4-8m2 13 10-6m-9 12 8 1" />
            </svg>
          </strong>{' '}
          <span className={styles.live}>Every site here is live.</span>
        </p>
        <SceneAvatar scene="works" className={styles.presenter} reaction={first} />
        <div className={styles.controls}>
          <button type="button" aria-label="Previous project" aria-controls="project-rail"
            disabled={first === 0} onClick={() => goTo(first - 1)}>
            <FiArrowLeft />
          </button>
          <button type="button" aria-label="Next project" aria-controls="project-rail"
            disabled={first === last} onClick={() => goTo(first + 1)}>
            <FiArrowRight />
          </button>
        </div>
      </div>
      <div id="project-rail" className={styles.rail} role="region" aria-label="Projects"
        tabIndex={0} ref={railRef} data-visible={railVisible} onScroll={measure} onKeyDown={navigate}>
        {projects.map(project => <ProjectCard project={project} key={project.id} />)}
      </div>
      <div className={styles.footer}>
        <div className={styles.position} aria-live="polite" aria-atomic="true">
          <span className="sr-only">Showing projects </span>
          {projects[first].number}{count > 1 && `–${projects[first + count - 1].number}`}
          <span> / {projects.length}</span>
        </div>
        <div className={styles.track} aria-hidden="true">
          <div style={{ width: count / projects.length * 100 + '%', transform: `translateX(${first / count * 100}%)` }} />
        </div>
        <a href="https://github.com/sijomonps?tab=repositories" target="_blank" rel="noopener noreferrer">
          <FaGithub /> All repositories <FiArrowUpRight />
        </a>
      </div>
    </section>
  )
}
