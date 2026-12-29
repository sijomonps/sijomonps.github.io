import { highlights } from './highlights'
import { projects } from './project'

export const marian = projects.find(project => project.id === 'marian-research')!
export const storyPath = marian.storyUrl!
export const college = 'Marian College Kuttikkanam (Autonomous)'

export const storyPhotos = [
  'Appriciation for Developing Website for College.webp',
  'Achivment.webp',
  'MCA Best Class.webp',
  'MCA 3rd Rank.webp',
  'MCA Friends.webp',
].map(filename => {
  const photo = highlights.find(item => item.image === '/higlight/' + filename)
  if (!photo) throw new Error('Missing Marian College photo: ' + filename)
  return photo
})
