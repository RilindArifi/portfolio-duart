// GENERATED FILE — do not edit by hand.
// Run `npm run sync:context` from the repository root after changing
// src/data/{about,experience,projects}.js or src/data/caseStudies/*.
export const KNOWLEDGE = `ABOUT DUART
Duart Kasapolli is a product designer. In his own words: "I've spent the last few years shaping products end to end — from wireframes and design systems to the pixels people actually touch. Outside of client work I tinker with my own tools, most of which never leave my laptop, and a few of which have turned into something real."
Interests: playing CS2 competitively on FACEIT; following crypto markets & technical analysis; training push/pull/legs at the gym; watching documentaries to sharpen my English.

EXPERIENCE
- Newcode — AI Product Designer (2024 — Now)
- Fortifai — Product Designer (2022 — 2024)
- Monun AG — UX/UI Designer (2021 — 2022)
- Clickus.io — UX/UI Designer (2020 — 2022)

PROJECTS
- Matrix Review (Live now)
- Memory & Personalization (Live now)
- Knowledge Base (Live now)
- Library (Live now)
- Polaris (Coming Soon)
- Aurora (Coming Soon)

CASE STUDIES
Matrix Review (Live now) — Turning a due diligence review into a table lawyers can trust
  Role: Product Designer. Collaborators: Product, engineering and ML. Scope: Research, interaction design, prototyping and testing.
  * Overview — How might lawyers review an entire data room without losing trust in the answers? Nova answered questions one document at a time. Due diligence required answers to the same questions across every data room contract, ready for partner review and client delivery.
  * Solution — Introducing Matrix Review: a data room you can question, cell by cell Documents are rows, questions are columns, and each cell holds an answer tied to its source.
  * Core Flows — From data room to client-ready tracker
  * Research — What I learned from due diligence teams I interviewed associates and partners and observed how reviews are split across a team, how answers are checked and what ends up in the tracker sent to the client.
  * Exploring Directions — Three models for bulk review I explored three structural directions and tested each with lawyers on the same task: find every contract a buyer could lose after closing.
  * Prototyping and Testing — Testing with real data rooms, not clean demos I prototyped the grid with complex data rooms, testing how easily lawyers could identify missing clauses, trace sources, and spot items needing review.
  * Design Decisions — Showing a missing answer as a finding
  * Designing for AI Limits — Designing around what the model can and can't do The hardest problems weren't visual. They came from how the model behaves at scale: it's slow on large reviews, sometimes unsure and occasionally unable to read a file. I worked with our ML engineer on how the interface should respond in each case.
  * Reflection — What I took from it

Memory & Personalization (Live now) — Designing an AI that remembers, for a profession built on confidentiality
  Role: Product Designer. Collaborators: Product, engineering, ML, security and compliance. Scope: Research, principles, interaction and content design.
  Personalization tells Nova who you are. Memory lets it keep useful context between conversations, without ever carrying client information from one matter to another.
  * Overview — How might Nova remember lawyers without remembering their clients? Lawyers wanted Nova to stop asking who they are. Their firms needed to be sure it would never carry client information from one matter to another. I designed memory for both audiences: the lawyer in the chat and the IT risk team who decide whether it's switched on.
  * Solution — Introducing memory you can watch: every save is shown, with an undo Nova remembers working preferences automatically, always shows what it saved, and never stores client or matter details.
  * Core Flows — Three places memory lives
  * Research — Two audiences with opposite concerns I interviewed lawyers and IT and risk leads to understand what lawyers repeat in every conversation, and what firms worry about when an AI remembers.
  * Exploring Directions — How much should Nova ask before it remembers? I explored three ways for Nova to decide when to remember something, from fully silent to asking every time.
  * Prototyping and Testing — Testing with a simulated week of work I tested the three models with lawyers over a simulated week of work, including a moment where Nova surfaced a memory they didn't expect. The focus was on whether people understood what Nova remembered and whether they felt in control.
  * Design Decisions — Show every memory at the moment it's saved
  * Designing for Confidentiality — When the model can’t tell “how” from “what”, it forgets The first principle only works if the model can tell working style from client facts. With our ML engineer and compliance lead, I defined the categories and what happens when the model isn't sure.
  * Reflection — What I took from it

Knowledge Base (Live now) — One assistant for the whole practice group, without breaking who can see what
  Role: Product Designer. Collaborators: Knowledge lawyers and internal stakeholders. Scope: User interviews, co-design, permissions UX and prototype testing.
  Knowledge lawyers wanted to share one AI assistant with their whole group. I designed a permissions-aware sharing experience, so colleagues can share an assistant without exposing confidential sources.
  * Overview — How might a practice group share one AI assistant without exposing confidential sources? I focused on understanding knowledge lawyers' workflows, identifying the challenges associated with different document permissions, and exploring how the sharing experience could be made safer and more transparent.
  * Solution — Introducing permissions-aware sharing: answers follow the reader, not the creator Colleagues share the same AI assistant, while each reader's answers are based only on sources they are authorised to access.
  * Core Flows — Two points in the experience
  * Research — What users needed before they'd share an assistant I interviewed users to understand their current workflows and the challenges they faced when working with sources that had different access permissions. The interviews explored users' expectations of a shared assistant, their concerns about restricted information, and what they needed to feel confident sharing an assistant with colleagues.
  * Exploring Directions — Co-designing the requirements with stakeholders Building on the interview findings, I collaborated with stakeholders to explore how the sharing experience could address these concerns. We discussed different permission scenarios, considered confidentiality requirements, and explored ways to help users understand access limitations when sharing an AI assistant.
  * Prototyping and Testing — Testing with permission scenarios I tested the sharing experience using scenarios involving sources with different access permissions. The focus was on whether users understood how permissions affected answers and whether the interface communicated access limitations clearly.
  * Design Decisions — Answers follow the reader's permissions, not the creator's The challenge was to make permission-related limitations clear without exposing confidential information or making sharing unnecessarily complicated.
  * Designing for Confidentiality — Balancing transparency with confidentiality Showing no message could leave readers confused when answers differ, while identifying restricted documents could reveal sensitive information. The chosen wording communicates the limitation without naming the documents.
  * Reflection — Outcome

Library (Live now) — We designed a destination. Lawyers wanted a shortcut.
  Role: Product Designer. Collaborators: Knowledge teams, product and search engineering. Scope: Research, information architecture and workflow design.
  Library is where a firm's prompts, assistants and review templates live. I designed how it's organised, and moved it into the place lawyers already work: the chat composer.
  * Overview — How might a firm's best AI work be found at the moment it's needed? Firms are creating hundreds of prompts, assistants and review templates. Library gives them one home, organised the way lawyers think, and brings it into the place they already work.
  * Solution — Introducing the Library “/” menu: the firm’s best work, inside every composer Typing “/” in any Nova composer shows Library items ranked for the user’s practice group, with verified items first.
  * Core Flows — Browse, pick up and curate
  * Research — How lawyers look for work they can reuse I interviewed lawyers and knowledge teams and ran a card sort to understand how they group reusable work and what makes them trust an item enough to use it on a client matter.
  * Exploring Directions — From a destination to a shortcut The first direction was a Library page to browse. Because lawyers start their work in a chat, I explored bringing Library items into the composer itself, and agreed the trade-offs with knowledge teams and search engineers.
  * Prototyping and Testing — Testing the “/” menu in everyday tasks I tested the menu with everyday tasks such as reviewing an NDA or drafting a client summary. The focus was on whether lawyers found the right item without leaving their work, and whether they could tell which items were verified.
  * Design Decisions — Bring Library to the work
  * Designing for Governance — A lifecycle that keeps shared work current A shared library only works if people trust it's up to date, so items move through a light review lifecycle that mirrors how firms already maintain precedents.
  * Reflection — What I took from it`
