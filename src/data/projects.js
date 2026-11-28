// `locked: true` puts a case study behind a code: the card opens a modal
// instead of navigating, and /work/<slug> asks for the code too, so a shared
// link gives nothing away on its own. `password` overrides the shared code from
// src/config/access.js for that one project.
export const projects = [
  {
    slug: 'matrix-review',
    title: 'Matrix Review',
    status: 'Live now',
    locked: true,
  },
  {
    slug: 'memory-and-personalization',
    title: 'Memory & Personalization',
    status: 'Live now',
    image: '/images/memory-and-personalization-cover.svg',
  },
  {
    slug: 'knowledge-base',
    title: 'Knowledge Base',
    status: 'Live now',
  },
  {
    slug: 'library',
    title: 'Library',
    status: 'Live now',
  },
  {
    title: 'Polaris',
    status: 'Coming Soon',
    gradient: 'violet',
  },
  {
    title: 'Aurora',
    status: 'Coming Soon',
    gradient: 'green',
  },
]
