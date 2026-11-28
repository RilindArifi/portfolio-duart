export default {
  slug: 'matrix-review',
  title: 'Matrix Review',
  status: 'Live now',
  accent: 'cream',
  headline: 'Turning a due diligence review into a table lawyers can trust',
  hero: { kind: 'plain', tone: 'grey' },
  meta: [
    { label: 'Role', value: 'Product Designer' },
    { label: 'Collaborators', value: 'Product, engineering and ML' },
    { label: 'Scope', value: 'Research, interaction design, prototyping and testing' },
  ],
  next: 'memory-and-personalization',
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      eyebrow: 'Overview',
      heading: 'How might lawyers review an entire data room without losing trust in the answers?',
      lead: 'Nova answered questions one document at a time. Due diligence required answers to the same questions across every data room contract, ready for partner review and client delivery.',
      blocks: [
        {
          type: 'featureGrid',
          columns: 3,
          items: [
            {
              title: 'Research',
              text: 'Understanding how due diligence teams split, review and check their work today.',
            },
            {
              title: 'Prototyping',
              text: 'Testing three models for bulk review with the lawyers who would use them.',
            },
            {
              title: 'Designing for AI',
              text: 'Making absent, uncertain and slow answers easy to review.',
            },
          ],
        },
        {
          type: 'statement',
          title: 'Problem: Due diligence is a table problem, solved in a chat window.',
          text: "Firms stretched Nova's chat to cover whole data rooms: uploading batches, repeating the same prompt and copying answers into Excel by hand. Answers were buried in paragraphs, couldn't be compared across contracts and couldn't be exported in the format the partner expected.",
        },
        {
          type: 'media',
          src: '/images/matrix-review-before.svg',
          // The export carries its own heading, legend and caption as outlines, so
          // the block adds none of them and the alt text has to say all of it.
          alt: 'Illustrative grid of contracts against questions. A third of the cells are filled in by hand, one is being read now, the rest are still to read: each cell was answered by reading the contract, then copied into the tracker by hand.',
        },
        {
          type: 'statement',
          title: 'Opportunity: Bring the tracker into Nova.',
          text: 'Lawyers already think in rows and columns. If the review itself became the tracker, every answer could be traced, checked and exported without leaving Nova.',
        },
        {
          type: 'featureGrid',
          columns: 3,
          items: [
            { title: 'Traceable', text: 'Every answer opens the clause it came from.' },
            { title: 'Comparable', text: 'Each column has a fixed answer format.' },
            { title: 'Reviewable', text: 'Missing and uncertain answers stand out.' },
          ],
        },
      ],
    },
    {
      id: 'solution',
      label: 'Solution',
      eyebrow: 'Solution',
      heading: 'Introducing Matrix Review: a data room you can question, cell by cell',
      lead: 'Documents are rows, questions are columns, and each cell holds an answer tied to its source.',
      blocks: [
        {
          type: 'media',
          src: '/images/matrix-review-grid.svg',
          // Like the figure above, the export is the whole frame — pill, panel and
          // the caption underneath — so the alt has to carry the words with it.
          alt: 'The review grid in Nova: documents down the left, questions across the top, each cell holding a verified, flagged or missing answer with the clause it came from. In the live demo: run the review, switch between before and after, and select a cell to see its source. Arrow keys move between cells.',
        },
      ],
    },
    {
      id: 'core-flows',
      label: 'Core Flows',
      eyebrow: 'Core Flows',
      heading: 'From data room to client-ready tracker',
      blocks: [
        {
          type: 'featureGrid',
          columns: 4,
          dots: true,
          items: [
            { title: 'Add documents', text: 'From the document system or a data room export.' },
            { title: 'Build columns', text: 'Write each question and choose its answer format.' },
            {
              title: 'Review the exceptions',
              text: 'Work through missing and uncertain answers with the source open.',
            },
            { title: 'Export', text: 'To Excel with sources and review status.' },
          ],
        },
        {
          type: 'media',
          kind: 'video',
          tone: 'cream',
          label: 'Video · Walkthrough',
          title: 'From data room to client-ready tracker',
          caption: {
            lead: 'Walkthrough.',
            text: 'Adding documents, building a column, reviewing a missing clause and exporting the tracker.',
          },
        },
        {
          type: 'statement',
          title: 'Asking the same question of every contract',
          text: 'Each column is a question with a fixed answer format, so answers can be sorted, filtered and compared. Saved column sets let teams reuse questions that have worked before.',
        },
        {
          type: 'media',
          src: '/images/matrix-review-column-builder.svg',
          alt: 'The column builder: a question typed into a new column, an answer format picked from Yes/No, date, short text, classification or number, and saved column sets shared through Library beside it.',
        },
        {
          type: 'featureGrid',
          columns: 3,
          items: [
            {
              title: 'Answer formats',
              text: 'Each column has a fixed shape, so it can be sorted, filtered and exported.',
            },
            {
              title: 'Saved column sets',
              text: 'Shared through Library, so teams reuse proven questions.',
            },
            {
              title: 'Test before running',
              text: 'Check a question on 3 files before running it on 300.',
            },
          ],
        },
        {
          type: 'paragraph',
          lead: 'Adding a column.',
          text: 'Testing a question on three documents first avoids running a badly worded question across hundreds of files.',
        },
        {
          type: 'statement',
          title: 'Reviewing what needs attention',
          text: 'The grid shows the state of the whole review at a glance. Selecting a cell opens the clause with the passage highlighted, where it can be verified or flagged.',
        },
        {
          type: 'media',
          src: '/images/matrix-review-source-panel.svg',
          alt: 'The review grid for Project Atlas: documents as rows, questions as columns, counts of answered, not-in-document, needs-review and verified cells across the top, and the source panel open at the right with the clause highlighted and Verify or Flag beneath it.',
        },
        {
          type: 'featureGrid',
          columns: 3,
          items: [
            {
              title: 'Status at a glance',
              text: 'Answered, not found, needs review and verified counts show the state of the whole review first.',
            },
            {
              title: 'Not in document',
              text: 'Absence is shown as a finding, never as an empty cell.',
            },
            {
              title: 'Needs review',
              text: 'Uncertain answers are tinted and stay in the review queue.',
            },
            {
              title: 'Source panel',
              text: 'The clause with the passage highlighted, one click from any cell.',
            },
            { title: 'Verify or flag', text: 'Human review status carries into the export.' },
            {
              title: 'Progressive fill',
              text: 'Lawyers review while the rest of the grid is still running.',
            },
          ],
        },
        {
          type: 'paragraph',
          lead: 'The review grid.',
          text: 'Every cell shows its state, and every answer is one click from its source.',
        },
      ],
    },
    {
      id: 'research',
      label: 'Research',
      eyebrow: 'Research',
      heading: 'What I learned from due diligence teams',
      lead: 'I interviewed associates and partners and observed how reviews are split across a team, how answers are checked and what ends up in the tracker sent to the client.',
      blocks: [
        {
          type: 'media',
          kind: 'image',
          tone: 'cream',
          label: 'Image · Research',
          title: 'Mapping a live due diligence review',
          caption: {
            lead: 'Research synthesis.',
            text: 'How a review moves from data room to partner sign-off, and where time and trust are lost.',
          },
        },
        {
          type: 'journey',
          stages: [
            {
              title: 'Receive data room',
              text: 'Hundreds of PDFs, scans and drafts.',
              pain: "No overview of what's inside",
            },
            {
              title: 'Split the work',
              text: 'Documents divided between associates.',
              pain: 'Inconsistent answers between people',
            },
            {
              title: 'Read and fill tracker',
              text: 'The same questions, document by document.',
              pain: 'Most of the hours go here',
            },
            {
              title: 'Partner review',
              text: 'Spot-checks the riskiest rows.',
              pain: 'Hard to see where an answer came from',
            },
            {
              title: 'Write the report',
              text: 'Findings summarised for the client.',
              pain: 'Answers re-typed into Word',
            },
          ],
        },
        {
          type: 'rows',
          items: [
            {
              title: 'Traceability',
              text: 'Lawyers needed to see where each answer came from before relying on it. Without a source, they re-read the clause themselves.',
            },
            {
              title: 'Missing clauses',
              text: "A missing clause is often the most important finding, but an empty cell couldn't show whether something was absent or simply not checked yet.",
            },
            {
              title: 'Review happens in passes',
              text: 'Associates fill and flag, then partners review the exceptions. The interface needed to show where each answer was in that process.',
            },
          ],
        },
      ],
    },
    {
      id: 'exploring-directions',
      label: 'Exploring Directions',
      eyebrow: 'Exploring Directions',
      heading: 'Three models for bulk review',
      lead: 'I explored three structural directions and tested each with lawyers on the same task: find every contract a buyer could lose after closing.',
      blocks: [
        {
          type: 'media',
          kind: 'image',
          tone: 'cream',
          label: 'Image · Sketches',
          title: 'Early sketches and wireframes',
          caption: {
            lead: 'Early explorations.',
            text: 'Rough layouts for bulk chat, per-document reports and the review grid.',
          },
        },
        {
          type: 'comparison',
          options: [
            {
              title: 'Bulk chat',
              tag: 'Rejected',
              image: '/images/matrix-review-wf-bulk-chat.svg',
              text: 'Upload a batch and ask in chat. Familiar, with no new UI to learn.',
              outcome:
                'Answers disappeared into long text. Nobody could compare documents or export the results.',
            },
            {
              title: 'Report per document',
              tag: 'Rejected',
              image: '/images/matrix-review-wf-report.svg',
              text: 'A structured summary for every document, with the same headings each time.',
              outcome:
                'Structured, but lawyers still reviewed one document at a time. Reading 300 reports was the original problem again.',
            },
            {
              title: 'Review grid',
              tag: 'Chosen',
              chosen: true,
              image: '/images/matrix-review-wf-grid.svg',
              text: 'Documents as rows, questions as columns, with the source beside the grid.',
              outcome:
                'Matched the tracker lawyers already used, and made it possible to compare answers across contracts.',
            },
          ],
        },
        {
          type: 'statement',
          title: 'Shaping the requirements with the team',
          text: 'With product, engineering and our ML engineer, I turned the research into requirements that balanced what lawyers needed with how the model behaves at scale.',
        },
        {
          type: 'checklist',
          items: [
            'Match the tracker format lawyers already deliver.',
            'Make every answer traceable to its source.',
            'Show clearly when an answer is missing or uncertain.',
            'Keep large reviews usable while answers are still processing.',
          ],
        },
      ],
    },
    {
      id: 'prototyping-and-testing',
      label: 'Prototyping and Testing',
      eyebrow: 'Prototyping and Testing',
      heading: 'Testing with real data rooms, not clean demos',
      lead: 'I prototyped the grid with complex data rooms, testing how easily lawyers could identify missing clauses, trace sources, and spot items needing review.',
      blocks: [
        {
          type: 'mediaGrid',
          columns: 2,
          items: [
            {
              kind: 'video',
              tone: 'cream',
              label: 'Video · Prototype v1',
              title: 'Waiting for the whole grid',
              caption: {
                lead: 'Version 1.',
                text: 'A progress bar and an empty grid. People left the tab.',
              },
            },
            {
              kind: 'video',
              tone: 'cream',
              label: 'Video · Prototype v2',
              title: 'Reviewing while the grid fills',
              caption: {
                lead: 'Version 2.',
                text: 'Visible rows answer first, so review starts straight away.',
              },
            },
          ],
        },
        { type: 'statement', title: 'Key user insights' },
        {
          type: 'checklist',
          dim: true,
          items: [
            "An empty cell was read as “not checked yet”, not as “not found”.",
            'Lawyers wanted to start reviewing before the whole grid had finished.',
            'Uncertain answers needed to look different from confident ones.',
          ],
        },
      ],
    },
    {
      id: 'design-decisions',
      label: 'Design Decisions',
      eyebrow: 'Design Decisions',
      heading: 'Showing a missing answer as a finding',
      blocks: [
        {
          type: 'callout',
          label: 'Key design decision',
          title: 'A missing answer is a finding, not an empty cell.',
          text: "When a clause isn't found, the cell says “Not in document” and how much of the document was searched, so absence becomes something a lawyer can check and report.",
        },
        {
          type: 'media',
          src: '/images/matrix-review-cell-states.svg',
          alt: 'Four ways a cell can say an answer is not there, side by side: an empty cell, "No", "N/A" — each marked rejected — and the chosen option, which states that the document was searched.',
          caption: {
            lead: "Four ways to say “it isn't there”.",
            text: "“No” reads as a clause that says no, and “N/A” sounds like the question doesn't apply. Only the last option states what was searched.",
          },
        },
        {
          type: 'decisions',
          items: [
            {
              title: 'Every cell is a citation',
              text: 'Selecting a cell opens the answer with the clause highlighted, and arrow keys move between rows.',
              why: 'partners judge the whole tracker by a few spot-checks.',
              tradeoff:
                'the source panel takes width, so it collapses and the document column stays fixed.',
            },
            {
              title: 'Explicit states for every cell',
              text: 'Queued, reading, answered, not in document and needs review each have their own treatment.',
              why: 'a lawyer can scan a column and see exactly where attention is needed.',
            },
            {
              title: 'Verification travels with the answer',
              text: 'Each cell can be verified or flagged, and that status carries into the export.',
              why: "review happens in passes, and the audit trail turns AI output into the team's own work.",
            },
          ],
        },
      ],
    },
    {
      id: 'designing-for-ai-limits',
      label: 'Designing for AI Limits',
      eyebrow: 'Designing for AI Limits',
      heading: "Designing around what the model can and can't do",
      lead: "The hardest problems weren't visual. They came from how the model behaves at scale: it's slow on large reviews, sometimes unsure and occasionally unable to read a file. I worked with our ML engineer on how the interface should respond in each case.",
      blocks: [
        {
          type: 'table',
          headers: ['Situation', 'Risk', 'Design response'],
          rows: [
            [
              'Scanned or unreadable files',
              "Absence claimed for text the model couldn't read",
              "A separate “Couldn't read” state, so absence is never claimed for an unreadable file",
            ],
            [
              'Contracts in several languages',
              'Answers that are hard to compare',
              "Answers in the question's language, with source quotes kept in the original",
            ],
            [
              'Hundreds of documents',
              'A long wait before the first answer',
              'Rows on screen are processed first, with a notification when the run finishes',
            ],
            [
              'Uncertain answers',
              'Low-confidence answers looking certain',
              "A “Needs review” flag that keeps the cell in the review queue",
            ],
          ],
        },
        {
          type: 'states',
          items: [
            {
              when: 'After 10 seconds',
              state: 'First answers',
              image: '/images/matrix-review-fill-10s.svg',
              text: 'Visible rows fill first, so there is something to review straight away.',
            },
            {
              when: 'After 1 minute',
              state: 'Reviewing',
              image: '/images/matrix-review-fill-1m.svg',
              text: 'Lawyers verify and flag answers while the rest of the grid is still filling.',
            },
            {
              when: 'Complete',
              state: 'Notified',
              image: '/images/matrix-review-fill-complete.svg',
              text: 'Nova sends a notification, and a summary points to the cells that need review.',
            },
          ],
        },
        {
          type: 'paragraph',
          lead: 'Progressive fill.',
          text: 'Rows on screen are answered first, so lawyers can start reviewing while the rest of the grid is still running.',
        },
      ],
    },
    {
      id: 'reflection',
      label: 'Reflection',
      eyebrow: 'Reflection',
      heading: 'What I took from it',
      blocks: [
        {
          type: 'featureGrid',
          columns: 3,
          items: [
            {
              title: 'The empty state was the product',
              text: "The cell that says “it isn't there” did more for trust than any cell with an answer.",
            },
            {
              title: 'Latency is a design material',
              text: 'Treating the wait as review time changed the feature more than any visual decision.',
            },
            {
              title: 'Test with messy data early',
              text: 'Real data rooms surfaced problems that clean prototypes never would.',
            },
          ],
        },
      ],
    },
  ],
}
