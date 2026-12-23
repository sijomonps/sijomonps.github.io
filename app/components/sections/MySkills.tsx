'use client'

import { useState, type CSSProperties } from 'react'
import SceneAvatar from '../common/SceneAvatar'
import styles from './Skills.module.css'
import AnimatedText from "../common/AnimatedText"
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiDjango,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiFirebase,
  SiDocker,
  SiVercel,
  SiRender,
  SiGithubpages,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiLinux,
} from 'react-icons/si'
import { FaAws, FaInfinity } from 'react-icons/fa6'
import { TbApi } from 'react-icons/tb'

const skillsByCategory = [
  {
    category: 'Frontend',
    items: [
      { name: 'HTML5', icon: SiHtml5, color: '#ff7041' },
      { name: 'CSS3', icon: SiCss, color: '#9382ff' },
      { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
      { name: 'React', icon: SiReact, color: '#61dafb' },
      { name: 'Next.js', icon: SiNextdotjs, color: 'var(--foreground)' },
      { name: 'TypeScript', icon: SiTypescript, color: '#509dec' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#a588ff' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#77c656' },
      { name: 'Express.js', icon: SiExpress, color: 'var(--foreground)' },
      { name: 'Django', icon: SiDjango, color: '#60cc9b' },
    ],
  },
  {
    category: 'Databases',
    items: [
      { name: 'MongoDB', icon: SiMongodb, color: '#59c461' },
      { name: 'Firebase', icon: SiFirebase, color: '#ffba38' },
      { name: 'MySQL', icon: SiMysql, color: '#61abdf' },
    ],
  },
  {
    category: 'Cloud & tools',
    items: [
      { name: 'Docker', icon: SiDocker, color: '#3b9cff' },
      { name: 'AWS', icon: FaAws, color: '#ffb545' },
      { name: 'Vercel', icon: SiVercel, color: 'var(--foreground)' },
      { name: 'Render', icon: SiRender, color: 'var(--foreground)' },
      { name: 'Git', icon: SiGit, color: '#ff7054' },
      { name: 'GitHub', icon: SiGithub, color: 'var(--foreground)' },
      { name: 'GitHub Pages', icon: SiGithubpages, color: 'var(--foreground)' },
      { name: 'GitHub Actions', icon: SiGithubactions, color: '#58a6ff' },
      { name: 'REST APIs', icon: TbApi, color: '#71d8d0' },
      { name: 'CI/CD', icon: FaInfinity, color: '#f2bc7c' },
      { name: 'Linux', icon: SiLinux, color: '#f6d246' },
    ],
  },
]

const categories = ['All', ...skillsByCategory.map(group => group.category)]
const allSkills = skillsByCategory.flatMap(group => group.items)

export default function MySkills() {
  const [selected, setSelected] = useState(0)
  const skills = selected === 0 ? allSkills : skillsByCategory[selected - 1].items

  return (
    <section id="skills" aria-labelledby="skills-heading" className={styles.skills}>
      <div className={styles.header}>
        <div className={styles.intro}>
          <AnimatedText variant="title">
            <h2 id="skills-heading">Technical <span>skills</span></h2>
          </AnimatedText>
          <SceneAvatar scene="skills" className={styles.rocket} reaction={selected} />
        </div>
        <div role="group" aria-label="Filter skills" className={styles.filters}>
          {categories.map((category, index) => (
            <button key={category} aria-pressed={selected === index} aria-controls="skill-list"
              onClick={() => setSelected(index)}>
              {category}
            </button>
          ))}
        </div>
      </div>
      <AnimatedText>
        <ul id="skill-list" className={styles.list} data-cascade key={selected}>
          {skills.map(({ icon: Icon, name, color }, index) => (
            <li key={name} style={{ '--i': index * .55, '--brand': color } as CSSProperties}>
              <Icon aria-hidden="true" />
              {name}
            </li>
          ))}
        </ul>
      </AnimatedText>
    </section>
  )
}
