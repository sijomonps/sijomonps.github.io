'use client'

import type { CSSProperties } from 'react'
import BackwaterImage from '../common/BackwaterImage'
import AnimatedText from '../common/AnimatedText'
import EmailButton from '../common/EmailButton'
import SceneAvatar from '../common/SceneAvatar'
import styles from './Contact.module.css'
import type { IconType } from 'react-icons'
import { FiGithub, FiInstagram, FiLinkedin, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'

type ContactItem = {
  label: string
  href: string
  Icon: IconType
}

const contactItems: ContactItem[] = [
  {
    label: 'Phone',
    href: 'tel:+916235719647',
    Icon: FiPhone,
  },
  {
    label: 'Location',
    href: 'https://maps.google.com/?q=Thiruvalla,+Kerala,+India',
    Icon: FiMapPin,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/sijomonps',
    Icon: FiGithub,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sijomonps/',
    Icon: FiLinkedin,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/zeejo.ae/',
    Icon: FiInstagram,
  },
]

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className={styles.contact}>
      <div className={styles.scenery} aria-hidden="true">
        <BackwaterImage className={styles.landscape} />
      </div>
      <SceneAvatar scene="contact" className={styles.boat} />
      <AnimatedText variant="title">
        <h2 id="contact-heading"><span>Let’s</span> connect</h2>
      </AnimatedText>
      <AnimatedText>
        <p>
          My goal is to grow as a full-stack developer by contributing to meaningful products, solving practical
          problems, and continuously improving through collaboration and real-world engineering experience.
        </p>
      </AnimatedText>
      <AnimatedText>
        <div data-cascade className={styles.links}>
          <EmailButton><FiMail aria-hidden="true" /> Email me</EmailButton>
          {contactItems.map(({ label, href, Icon }, index) => (
            <a key={label} href={href} style={{ '--i': index + 1 } as CSSProperties}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={label} title={label}>
              <Icon aria-hidden="true" />
            </a>
          ))}
        </div>
      </AnimatedText>
    </section>
  )
}
