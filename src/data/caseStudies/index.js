import matrixReview from './matrix-review.js'
import memoryAndPersonalization from './memory-and-personalization.js'
import knowledgeBase from './knowledge-base.js'
import library from './library.js'

export const caseStudies = [matrixReview, memoryAndPersonalization, knowledgeBase, library]

export function getCaseStudy(slug) {
  return caseStudies.find((study) => study.slug === slug)
}
