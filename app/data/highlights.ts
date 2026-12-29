export type Highlight = {
  image: string
  name: string
  width: number
  height: number
}

// The wall interleaves these photos across its rows. Dimensions reserve space before lazy loading.
const photos: [filename: string, description: string, width: number, height: number][] = [
  ['Bcom Friends.webp', 'A group selfie with BCom classmates', 600, 800],
  ['With Riya Shibu.webp', 'With Riya Shibu', 480, 621],
  ['TedxKcmt.webp', 'The team behind the TEDxKCMT sign', 800, 565],
  ['Sahya Core team.jpeg', 'A selfie with the Sahya team', 800, 600],
  ['Graduation_.webp', 'In my graduation gown', 600, 800],
  ['Appriciation for Developing Website for College.webp', 'Sijomon P S receiving a certificate for developing the Marian Research Portal at Marian College Kuttikkanam', 750, 1000],
  ['NASA Space Apps Challenge.webp', 'With teammates at the NASA Space Apps Challenge', 1000, 563],
  ['Workshop on Github.webp', 'Demonstrating GitHub in a classroom', 1000, 547],
  ['Chess Competition.webp', 'Playing in a chess competition', 750, 1000],
  ['MCA Best Class Award.webp', 'Sijomon P S with the MCA best class trophy at Marian College Kuttikkanam', 563, 1000],
  ['Drawing for a Teacher.webp', 'Presenting a portrait to a teacher', 600, 800],
  ['TedxKcmt friends.webp', 'With friends at TEDxKCMT', 800, 597],
  ['friends MCA.webp', 'An evening with MCA friends', 800, 599],
  ['Portrait Freelance.webp', 'A commissioned portrait of two people', 750, 1000],
  ['With Baby Jean.webp', 'With Baby Jean', 480, 621],
  ['MCA Friends.webp', 'Sijomon P S with his MCA classmates at Marian College Kuttikkanam', 800, 450],
  ['Project Presentation.webp', 'Presenting a project', 459, 610],
  ['Graduation.jpeg', 'Looking out across campus in graduation robes', 630, 892],
  ['Sahya Core Team.webp', 'The Sahya core team outdoors', 800, 600],
  ['Drawing.webp', 'A pencil portrait on my drawing board', 600, 800],
  ['Graduation.webp', 'Graduation day with friends', 800, 450],
  ['Bcom Outstanding Student.webp', 'BCom outstanding student award', 480, 640],
  ['Presentation.webp', 'Presenting to a classroom', 1000, 692],
  ['Drawing for a Teacher_.webp', 'A portrait drawn for a teacher', 691, 921],
  ['TedxKcmt_.webp', 'TEDxKCMT group photo on stage', 800, 565],
  ['Went to take Promotion Video For DC College.webp', 'On a trip to film a college promotional video', 480, 853],
  ['Freelance Portrait Drawings .webp', 'Commissioned pencil portraits', 600, 800],
  ['MCA Best Class.webp', 'Marian College Kuttikkanam MCA students with the best class trophy', 800, 600],
  ['Prices.webp', 'Prizes and certificates', 480, 853],
  ['With Gokul Bijuraj.webp', 'With Gokul Bijuraj', 480, 640],
  ['Took a Class for Computer Science Students .webp', 'With computer science students after a class', 800, 450],
  ['Editing.webp', 'Editing a video on my laptop', 480, 640],
  ['Conducting Workshop on Github.webp', 'Leading a GitHub workshop', 750, 1000],
  ['Drawing for a Teacher.jpeg', 'A group portrait with a teacher and her drawing', 392, 220],
  ['MCA 3rd Rank.webp', 'First-semester MCA grade holders at Marian College Kuttikkanam, including Sijomon P S', 737, 921],
  ['Conducting Workshop on_Github.webp', 'Helping students during a GitHub workshop', 1000, 750],
  ['My Editig Got Millions of views.webp', 'A selection of my video edits', 480, 690],
  ['TedxKcmt Team.webp', 'TEDxKCMT team in the auditorium', 800, 600],
  ['Achivment.webp', 'Marian College Kuttikkanam congratulates Sijomon P S for developing the Marian Research Portal', 532, 800],
  ['Conducting Workshop on Github_.webp', 'The computer lab during a GitHub workshop', 1000, 750],
  ['After effects Editing.webp', 'Working in After Effects', 480, 783],
]

export const highlights: Highlight[] = photos.map(([filename, name, width, height]) => ({
  image: '/higlight/' + filename,
  name,
  width,
  height,
}))
