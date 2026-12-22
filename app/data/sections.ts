// Page order. Each pose is a zero-based cell in the 4 × 2 section-guide sprite.
export const sections = [
  { id: 'home', name: 'Home', pose: 7 },
  { id: 'works', name: 'Works', pose: 0 },
  { id: 'about', name: 'About', pose: 1 },
  { id: 'highlights', name: 'Gallery', pose: 2 },
  { id: 'recommendations', name: 'Recommendations', pose: 3 },
  { id: 'skills', name: 'Skills', pose: 4 },
  { id: 'education', name: 'Education', pose: 5 },
  { id: 'contact', name: 'Contact', pose: 6 },
] as const
