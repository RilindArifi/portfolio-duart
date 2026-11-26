// Generates worker/src/context.generated.js from the site's own data files, so
// the Ask Duart knowledge base can never drift from what the site shows.
// Run with: npm run sync:context
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

import { aboutParagraph, aboutInterests } from '../src/data/about.js'
import { experience } from '../src/data/experience.js'
import { projects } from '../src/data/projects.js'
import { caseStudies } from '../src/data/caseStudies/index.js'

const here = dirname(fileURLToPath(import.meta.url))
const outFile = resolve(here, '../worker/src/context.generated.js')

// The About page is written in the first person; the assistant answers in the
// third, so the paragraph is quoted rather than reworded.
const about = [
  `Duart Kasapolli is a product designer. In his own words: "${aboutParagraph}"`,
  `Interests: ${aboutInterests.join('; ')}.`,
].join('\n')

const experienceLines = experience
  .map((role) => `- ${role.company} — ${role.role} (${role.year})`)
  .join('\n')

const projectLines = projects
  .map((project) => `- ${project.title} (${project.status})`)
  .join('\n')

// Only the section leads, so the prompt stays bounded.
const caseStudyBlocks = caseStudies
  .map((study) => {
    const meta = study.meta.map((item) => `${item.label}: ${item.value}`).join('. ')
    const sections = study.sections
      .filter((section) => section.heading)
      .map((section) => {
        const lead = section.lead ? ` ${section.lead}` : ''
        return `  * ${section.label} — ${section.heading}${lead}`
      })
      .join('\n')

    return [
      `${study.title} (${study.status}) — ${study.headline}`,
      `  ${meta}.`,
      study.intro ? `  ${study.intro}` : null,
      sections,
    ]
      .filter(Boolean)
      .join('\n')
  })
  .join('\n\n')

const contents = `// GENERATED FILE — do not edit by hand.
// Run \`npm run sync:context\` from the repository root after changing
// src/data/{about,experience,projects}.js or src/data/caseStudies/*.
export const KNOWLEDGE = \`ABOUT DUART
${about}

EXPERIENCE
${experienceLines}

PROJECTS
${projectLines}

CASE STUDIES
${caseStudyBlocks}\`
`

writeFileSync(outFile, contents.replace(/\$\{/g, '\\${'), 'utf8')
console.log(`Wrote ${outFile} (${contents.length} chars)`)
