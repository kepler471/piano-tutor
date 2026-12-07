import type { LessonSource } from './types'

/** Every page here was read while writing the lessons that cite it. */

/** A section of Hutchinson's textbook, by its page name. */
export const hutchinson = (page: string, section: string): LessonSource => ({
  author: 'Robert Hutchinson',
  title: `Music Theory for the 21st-Century Classroom: ${section}`,
  url: `https://musictheory.pugetsound.edu/mt21c/${page}.html`,
  licence: 'Free online, GNU Free Documentation License',
})

const schmidtJones = (page: string, chapter: string): LessonSource => ({
  author: 'Catherine Schmidt-Jones',
  title: `Understanding Basic Music Theory: ${chapter} (on EarMaster)`,
  url: `https://www.earmaster.com/music-theory-online/ch01/${page}.html`,
  licence: 'Free online, Creative Commons Attribution 2.0',
})
export const SJ_PITCH = schmidtJones('chapter-1-1', '1.1 Pitch')
export const SJ_TIME = schmidtJones('chapter-1-2', '1.2 Time')
export const SJ_STYLE = schmidtJones('chapter-1-3', '1.3 Style')

export const CREVISTON_PEDAL: LessonSource = {
  author: 'Hannah Creviston',
  title: 'Piano Pedaling Teaching Tips (Yamaha Educators, 2021)',
  url: 'https://hub.yamaha.com/music-educators/instruments/piano/piano-pedagogy-pedaling/',
  licence: 'Free to read, all rights reserved',
}
export const WIKI_PEDAL: LessonSource = {
  author: 'Wikipedia contributors',
  title: 'Sustain pedal',
  url: 'https://en.wikipedia.org/wiki/Sustain_pedal',
  licence: 'Creative Commons Attribution-ShareAlike 4.0',
}

// --- further reading ---

export const mtNet = (lesson: number, name: string, note: string) => ({
  title: `musictheory.net: ${name}`,
  url: `https://www.musictheory.net/lessons/${lesson}`,
  note,
})
export const more = (page: string, name: string, note: string) => ({
  title: `Hutchinson: ${name}`,
  url: `https://musictheory.pugetsound.edu/mt21c/${page}.html`,
  note,
})
export const OMT = {
  title: 'Open Music Theory (Gotham and others)',
  url: 'https://viva.pressbooks.pub/openmusictheory/',
  note: 'A complete free university textbook with exercises, for when you want to go deeper.',
}
export const OMT_NOTATION = {
  title: 'Open Music Theory: Other Aspects of Notation',
  url: 'https://viva.pressbooks.pub/openmusictheory/chapter/other-aspects-of-notation/',
  note: 'Dynamics, articulation, tempo words and repeat signs in one free textbook chapter.',
}
export const OMT_FORM = {
  title: 'Open Music Theory: Form',
  url: 'https://viva.pressbooks.pub/openmusictheory/part/form/',
  note: 'A free textbook unit that goes from single phrases up to rondo and sonata form.',
}

/** A chapter of Open Music Theory, read from the book's 2023 export. */
export const omt = (slug: string, chapter: string): LessonSource => ({
  author: 'Mark Gotham, Kyle Gullings, Chelsey Hamm, Bryn Hughes, Brian Jarvis, Megan Lavengood and John Peterson (editors)',
  title: `Open Music Theory: ${chapter}`,
  url: `https://viva.pressbooks.pub/openmusictheory/chapter/${slug}/`,
  licence: 'Free online, Creative Commons Attribution-ShareAlike 4.0',
})
