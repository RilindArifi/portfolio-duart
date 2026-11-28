export default {
  slug: 'memory-and-personalization',
  title: 'Memory & Personalization',
  status: 'Live now',
  accent: 'violet',
  headline: 'Designing an AI that remembers, for a profession built on confidentiality',
  hero: {
    src: '/images/memory-and-personalization-cover.svg',
    alt: 'Memory in Nova: the chat with a remembered-context panel open beside it.',
  },
  meta: [
    { label: 'Role', value: 'Product Designer' },
    { label: 'Collaborators', value: 'Product, engineering, ML, security and compliance' },
    { label: 'Scope', value: 'Research, principles, interaction and content design' },
  ],
  intro:
    'Personalization tells Nova who you are. Memory lets it keep useful context between conversations, without ever carrying client information from one matter to another.',
  next: 'knowledge-base',
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      eyebrow: 'Overview',
      heading: 'How might Nova remember lawyers without remembering their clients?',
      lead: "Lawyers wanted Nova to stop asking who they are. Their firms needed to be sure it would never carry client information from one matter to another. I designed memory for both audiences: the lawyer in the chat and the IT risk team who decide whether it's switched on.",
      blocks: [
        {
          type: 'featureGrid',
          columns: 3,
          items: [
            {
              title: 'Research',
              text: 'Understanding what lawyers repeat, and what risk teams fear.',
            },
            { title: 'Principles', text: 'Agreeing what Nova may and may not remember.' },
            {
              title: 'Trust and control',
              text: 'Making every memory visible, editable and easy to switch off.',
            },
          ],
        },
        {
          type: 'statement',
          title: 'Problem: Helpful and confidential pull in opposite directions.',
          text: "Lawyers repeated their role, jurisdiction and preferences in every chat. But memory that carries client or matter information between conversations would put the firm's duty of confidentiality at risk.",
        },
        {
          type: 'media',
          // The export carries the heading, the accent label and the caption
          // line as outlines, so they read from the alt text rather than being
          // set a second time underneath it.
          src: '/images/memory-and-personalization-tension.svg',
          alt: 'The tension: what lawyers repeat in every chat, and what must never carry over. How you work — repeated in every conversation, safe to remember: senior associate, Norwegian employment law, conclusion first, UK spelling, short paragraphs. What you work on — confidential, must never appear in another matter: client names, deal terms, matter facts, document contents, privileged advice. Illustrative: memory had to help with the left column without ever touching the right one.',
        },
        {
          type: 'statement',
          title: 'Opportunity: Remember how lawyers work, never what they work on.',
          text: 'What lawyers wanted remembered was about themselves. What risk teams feared was about their clients. Separating the two made memory both useful and safe.',
        },
      ],
    },
    {
      id: 'solution',
      label: 'Solution',
      eyebrow: 'Solution',
      heading: 'Introducing memory you can watch: every save is shown, with an undo',
      lead: 'Nova remembers working preferences automatically, always shows what it saved, and never stores client or matter details.',
      blocks: [
        {
          type: 'media',
          // The export carries the live-demo tag at the top and the caption at
          // the foot as outlines, so neither is set again around it.
          src: '/images/memory-and-personalization-demo.svg',
          alt: 'Live demo, recreated with demo data to protect client confidentiality: Nova saves a working preference, shows what it saved and offers an Undo. In the demo, working preferences are remembered with an Undo, client details are never stored, and confidential chat turns memory off.',
        },
      ],
    },
    {
      id: 'core-flows',
      label: 'Core Flows',
      eyebrow: 'Core Flows',
      heading: 'Three places memory lives',
      blocks: [
        {
          type: 'media',
          kind: 'video',
          tone: 'violet',
          label: 'Video · Walkthrough',
          title: 'Memory in everyday use',
          caption: {
            lead: 'Walkthrough.',
            text: 'Setting up a profile, seeing a memory being saved, undoing it and switching to confidential chat.',
          },
        },
        {
          type: 'statement',
          title: 'In the chat',
          text: 'A profile the user writes once sets the context for every conversation. When Nova learns a preference, a notice under the reply says exactly what was saved.',
        },
        {
          type: 'media',
          src: '/images/memory-and-personalization-chat.svg',
          alt: 'Nova\u2019s chat with memory on: the header shows the memory status and a confidential-chat switch, a notice under the reply states what was saved with Undo and Edit, and the personalization panel on the right holds role, practice area, jurisdictions and answer preferences.',
        },
        {
          type: 'featureGrid',
          columns: 2,
          items: [
            { title: 'Memory status', text: 'Visible in every chat header.' },
            {
              title: 'Confidential chat',
              text: 'One click for a chat that neither uses nor stores memory.',
            },
            {
              title: 'Memory notice',
              text: 'States exactly what was saved, with Undo and Edit.',
            },
            {
              title: 'Personalization panel',
              text: 'Role, practice area, jurisdictions and preferences, written once by the user.',
            },
            { title: 'Memory manager', text: 'Always one click away.' },
          ],
        },
        {
          type: 'paragraph',
          lead: 'Memory in the chat.',
          text: 'The profile panel, the memory notice and confidential chat are all one click away.',
        },
        {
          type: 'statement',
          title: 'In the memory list',
          text: 'Every memory is a plain-language sentence the user can read, edit or delete, with where it was learned.',
        },
        {
          type: 'media',
          src: '/images/memory-and-personalization-memory-list.svg',
          alt: 'The memory manager: twelve items listed as plain sentences under “What Nova remembers”, each with where it was learned and an Edit and a remove control, a Pause memory and Delete all pair in the header, and a line at the foot stating that Nova never remembers client names, matter details or document contents.',
        },
        {
          type: 'featureGrid',
          columns: 2,
          items: [
            { title: 'Plain-language memories', text: 'Each one is a sentence the user can read.' },
            { title: 'Where it was learned', text: 'Nothing appears to come from nowhere.' },
            { title: 'Edit or delete', text: 'Any memory, at any time.' },
            {
              title: 'The rule on the page',
              text: "What's never stored is stated where users look, not in a help article.",
            },
            { title: 'Pause or delete all', text: 'Leaving is as easy as switching it on.' },
          ],
        },
        {
          type: 'paragraph',
          lead: 'The memory manager.',
          text: "The rule about what's never stored sits on the page itself.",
        },
        {
          type: 'statement',
          title: "In the firm's settings",
          text: "A lawyer never gets to use memory unless the firm's IT and risk team approves it, so the admin settings answer the questions they ask in a security review.",
        },
        {
          type: 'media',
          kind: 'image',
          tone: 'violet',
          label: 'Image · Admin settings',
          title: 'Firm-wide memory controls',
        },
        {
          type: 'paragraph',
          lead: 'Admin settings.',
          text: 'Firm-wide control, rollout by practice group, retention, restricted matters and an audit log.',
        },
      ],
    },
    {
      id: 'research',
      label: 'Research',
      eyebrow: 'Research',
      heading: 'Two audiences with opposite concerns',
      lead: 'I interviewed lawyers and IT and risk leads to understand what lawyers repeat in every conversation, and what firms worry about when an AI remembers.',
      blocks: [
        {
          type: 'rows',
          items: [
            {
              title: 'Repetition',
              text: 'Lawyers repeated the same context in every chat: their role, jurisdiction and how they like answers written.',
            },
            {
              title: 'Confidentiality',
              text: 'Risk teams were concerned that facts from one client matter could appear in another conversation.',
            },
          ],
        },
        {
          type: 'statement',
          title: 'Principles agreed before any screens',
          text: 'Memory touched security, legal, sales and engineering, so I wrote principles first and used them to check every later decision.',
        },
        {
          type: 'featureGrid',
          columns: 3,
          items: [
            {
              title: 'Remember how, never what',
              text: 'Preferences only. Never client or matter facts.',
            },
            { title: 'No silent memory', text: 'Every save appears on screen, with an undo.' },
            { title: 'The firm decides', text: 'Admins control whether, where and for how long.' },
          ],
        },
        {
          type: 'media',
          kind: 'image',
          tone: 'violet',
          label: 'Image · Workshop',
          title: 'Agreeing the memory principles',
          caption: {
            lead: 'Principles workshop.',
            text: 'Security, compliance, ML and product agreeing what Nova may and may not remember.',
          },
        },
      ],
    },
    {
      id: 'exploring-directions',
      label: 'Exploring Directions',
      eyebrow: 'Exploring Directions',
      heading: 'How much should Nova ask before it remembers?',
      lead: 'I explored three ways for Nova to decide when to remember something, from fully silent to asking every time.',
      blocks: [
        {
          type: 'comparison',
          options: [
            {
              title: 'A · Silent memory',
              tag: 'Rejected',
              image: '/images/memory-and-personalization-wf-silent.svg',
              text: 'Effortless, until the leak scenario.',
              outcome:
                'After an unexpected memory appeared, most people wanted memory switched off entirely.',
            },
            {
              title: 'B · Ask every time',
              tag: 'Rejected',
              image: '/images/memory-and-personalization-wf-ask.svg',
              text: 'Safest on paper.',
              outcome: 'Felt like cookie banners. People soon clicked “No” without reading.',
            },
            {
              title: 'C · Visible notices',
              tag: 'Shipped',
              image: '/images/memory-and-personalization-wf-notices.svg',
              chosen: true,
              text: 'Saves automatically, but always shows what it saved.',
              outcome:
                "People read the notice, corrected it sometimes, and trusted the list because they'd watched it being built.",
            },
          ],
        },
      ],
    },
    {
      id: 'prototyping-and-testing',
      label: 'Prototyping and Testing',
      eyebrow: 'Prototyping and Testing',
      heading: 'Testing with a simulated week of work',
      lead: "I tested the three models with lawyers over a simulated week of work, including a moment where Nova surfaced a memory they didn't expect. The focus was on whether people understood what Nova remembered and whether they felt in control.",
      blocks: [
        {
          type: 'mediaGrid',
          columns: 2,
          items: [
            {
              kind: 'video',
              tone: 'violet',
              label: 'Video · Prototype',
              title: 'Silent memory',
              caption: {
                lead: 'Model A.',
                text: 'Memory updates in the background, with nothing shown.',
              },
            },
            {
              kind: 'video',
              tone: 'violet',
              label: 'Video · Prototype',
              title: 'Visible memory notices',
              caption: {
                lead: 'Model C.',
                text: 'Every save appears under the reply, with an undo.',
              },
            },
          ],
        },
        { type: 'statement', title: 'Key user insights' },
        {
          type: 'checklist',
          items: [
            'Silent memory felt like surveillance as soon as something unexpected appeared.',
            'Asking every time was safe on paper, but people stopped reading the prompts.',
            'Seeing each save as it happened built trust in the whole list.',
          ],
        },
      ],
    },
    {
      id: 'design-decisions',
      label: 'Design Decisions',
      eyebrow: 'Design Decisions',
      heading: "Show every memory at the moment it's saved",
      blocks: [
        {
          type: 'callout',
          label: 'Key design decision',
          title: "Nova shows every memory at the moment it's saved.",
          text: 'Memory saves automatically, but always tells the user exactly what it saved, with Undo and Edit. Nothing is remembered silently, and users never have to approve each save.',
        },
        { type: 'statement', title: 'How the notice evolved' },
        {
          type: 'featureGrid',
          columns: 3,
          dots: true,
          items: [
            {
              title: 'A toast',
              text: 'Disappeared after a few seconds, and most people never saw it.',
            },
            {
              title: 'Inline, but vague',
              text: '“Memory updated” was seen, but made people anxious about what was stored.',
            },
            {
              title: 'Inline and specific',
              text: "States exactly what was saved, in the user's own words, with Undo and Edit.",
            },
          ],
        },
        {
          type: 'table',
          headers: ['Moment', 'Before', 'After'],
          rows: [
            [
              'Memory saved',
              'Memory updated',
              'Remembered: summaries for partners lead with the conclusion',
            ],
            [
              'Confidential chat',
              'Incognito mode',
              'Confidential chat: nothing here is remembered or used later',
            ],
            ['Delete all', 'Are you sure?', 'Delete all 12 memories? Your profile stays as it is.'],
          ],
        },
      ],
    },
    {
      id: 'designing-for-confidentiality',
      label: 'Designing for Confidentiality',
      eyebrow: 'Designing for Confidentiality',
      heading: 'When the model can’t tell “how” from “what”, it forgets',
      lead: "The first principle only works if the model can tell working style from client facts. With our ML engineer and compliance lead, I defined the categories and what happens when the model isn't sure.",
      blocks: [
        {
          type: 'media',
          kind: 'image',
          tone: 'violet',
          label: 'Image · Diagram',
          title: 'How Nova decides what to remember',
          caption: {
            lead: 'Classification flow.',
            text: 'Each statement is sorted into working style, professional context or client facts before anything is stored.',
          },
        },
        {
          type: 'table',
          headers: ['Category', 'Example', "Nova's behaviour"],
          rows: [
            [
              'Working style',
              '“Keep summaries under 200 words”',
              'Remembered, and shown as a notice',
            ],
            [
              'Professional context',
              '“I mostly work on Swedish employment law”',
              'Suggested as a profile update instead',
            ],
            ['Client or matter facts', '“Fjordbank is acquiring Kvist AS”', 'Never remembered'],
            ['Unclear', 'Anything ambiguous', 'Not remembered'],
          ],
        },
        {
          type: 'paragraph',
          lead: 'When in doubt, forget.',
          text: 'A missed preference costs one repeated sentence. A stored client fact could cost the firm a client.',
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
              title: 'Design for the approver too',
              text: 'In enterprise AI, the person who switches a feature on matters as much as the person who uses it.',
            },
            {
              title: 'Transparency beats permission',
              text: 'Asking every time looked safest and was ignored. Showing every save built more trust.',
            },
            {
              title: 'Principles scale decisions',
              text: 'Agreeing them early let four teams make consistent choices quickly.',
            },
          ],
        },
      ],
    },
  ],
}
