export default {
  slug: 'library',
  title: 'Library',
  status: 'Live now',
  accent: 'green',
  headline: 'We designed a destination. Lawyers wanted a shortcut.',
  hero: {
    kind: 'image',
    tone: 'green',
    label: 'Image · Library',
    title: 'Library in Nova',
  },
  meta: [
    { label: 'Role', value: 'Product Designer' },
    { label: 'Collaborators', value: 'Knowledge teams, product and search engineering' },
    { label: 'Scope', value: 'Research, information architecture and workflow design' },
  ],
  intro:
    "Library is where a firm's prompts, assistants and review templates live. I designed how it's organised, and moved it into the place lawyers already work: the chat composer.",
  next: 'matrix-review',
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      eyebrow: 'Overview',
      heading: "How might a firm's best AI work be found at the moment it's needed?",
      lead: 'Firms are creating hundreds of prompts, assistants and review templates. Library gives them one home, organised the way lawyers think, and brings it into the place they already work.',
      blocks: [
        {
          type: 'featureGrid',
          columns: 3,
          items: [
            {
              title: 'Research',
              text: 'Understanding how lawyers look for, and trust, reusable work.',
            },
            {
              title: 'Information architecture',
              text: 'Organising items by practice group, task and type.',
            },
            { title: 'Workflow design', text: 'Bringing Library into every Nova composer.' },
          ],
        },
        {
          type: 'statement',
          title: "Problem: The firm's best AI work was hidden in inboxes.",
          text: "Good prompts and assistants were scattered across chats, documents and email. Teams rebuilt the same things, and colleagues couldn't tell which items were current or approved.",
        },
        {
          type: 'media',
          kind: 'image',
          tone: 'cream',
          label: 'Before Library',
          title: 'One NDA review prompt, four places, four versions',
          caption: {
            lead: 'Illustrative.',
            text: 'Good work existed, but nobody could tell which version to trust.',
          },
        },
        {
          type: 'statement',
          title: 'Opportunity: One trusted home, available everywhere.',
          text: 'If reusable work had a clear owner and a status, and appeared wherever lawyers start a task, the best version would become the easiest one to use.',
        },
      ],
    },
    {
      id: 'solution',
      label: 'Solution',
      eyebrow: 'Solution',
      heading: 'Introducing the Library “/” menu: the firm’s best work, inside every composer',
      lead: 'Typing “/” in any Nova composer shows Library items ranked for the user’s practice group, with verified items first.',
      blocks: [
        {
          type: 'media',
          kind: 'image',
          tone: 'green',
          label: 'Live demo',
          title: 'Recreated with demo data to protect client confidentiality',
          caption: {
            lead: 'In the demo:',
            text: 'items from your practice group rank first, then verified items. Arrow keys and Enter pick one.',
          },
        },
      ],
    },
    {
      id: 'core-flows',
      label: 'Core Flows',
      eyebrow: 'Core Flows',
      heading: 'Browse, pick up and curate',
      blocks: [
        {
          type: 'media',
          kind: 'video',
          tone: 'green',
          label: 'Video · Walkthrough',
          title: 'Using Library from the composer',
          caption: {
            lead: 'Walkthrough.',
            text: 'Typing “/”, choosing a verified item and running it without leaving the chat.',
          },
        },
        {
          type: 'statement',
          title: 'Browse by practice group',
          text: "Practice group is the main navigation, task is a filter and type is a secondary tab for people who know what they're looking for.",
        },
        {
          type: 'media',
          kind: 'image',
          tone: 'green',
          label: 'Image · Navigation',
          title: 'Practice group, task and type',
          caption: {
            lead: 'Three ways into the same item.',
            text: 'Practice group first, then task, then type.',
          },
        },
        {
          type: 'statement',
          title: 'Pick it up with “/”',
          text: 'The same menu works in chat, in assistants and when adding columns in Matrix Review.',
        },
        {
          type: 'media',
          kind: 'image',
          tone: 'green',
          label: 'Image · Composer',
          title: 'The “/” menu inside the chat composer',
        },
        {
          type: 'featureGrid',
          columns: 2,
          items: [
            {
              title: 'Scoped to your group',
              text: 'Items are ranked for the practice group you work in.',
            },
            { title: 'Verified first', text: 'Curated, approved items rank above everything else.' },
            { title: 'Your own items', text: 'Personal prompts appear too, clearly labelled.' },
            {
              title: 'Keyboard first',
              text: 'Choose and run an item without leaving the composer.',
            },
          ],
        },
        {
          type: 'paragraph',
          lead: 'The “/” menu.',
          text: "Items are ranked by practice group, then verification, then the user's own history.",
        },
        {
          type: 'statement',
          title: 'Curate and verify',
          text: "Knowledge teams manage the firm's shared items on the Library page, verify the ones colleagues can rely on and retire what's out of date.",
        },
      ],
    },
    {
      id: 'research',
      label: 'Research',
      eyebrow: 'Research',
      heading: 'How lawyers look for work they can reuse',
      lead: 'I interviewed lawyers and knowledge teams and ran a card sort to understand how they group reusable work and what makes them trust an item enough to use it on a client matter.',
      blocks: [
        {
          type: 'rows',
          items: [
            {
              title: 'Practice group first',
              text: 'Lawyers grouped work by practice area before anything else. Terms like “prompt” and “workflow” meant little to them.',
            },
            {
              title: 'Trust depends on who made it',
              text: 'Lawyers relied on items from their knowledge team, and checked items from unknown colleagues before using them.',
            },
            {
              title: 'Work starts in the chat',
              text: 'Lawyers rarely browsed for tools. They started a chat and wanted the right one at that moment.',
            },
          ],
        },
        {
          type: 'media',
          kind: 'image',
          tone: 'green',
          label: 'Image · Research',
          title: 'Card sort results',
          caption: {
            lead: 'Card sort.',
            text: 'How lawyers grouped real Library items, with practice group emerging first.',
          },
        },
      ],
    },
    {
      id: 'exploring-directions',
      label: 'Exploring Directions',
      eyebrow: 'Exploring Directions',
      heading: 'From a destination to a shortcut',
      lead: 'The first direction was a Library page to browse. Because lawyers start their work in a chat, I explored bringing Library items into the composer itself, and agreed the trade-offs with knowledge teams and search engineers.',
      blocks: [
        {
          type: 'mediaGrid',
          columns: 2,
          items: [
            {
              kind: 'image',
              tone: 'green',
              label: 'Image · Direction A',
              title: 'A Library page to browse',
              caption: {
                lead: 'Direction A.',
                text: 'Complete, but it asked lawyers to leave their work.',
              },
            },
            {
              kind: 'image',
              tone: 'green',
              label: 'Image · Direction B',
              title: 'A “/” menu in every composer',
              caption: {
                lead: 'Direction B.',
                text: 'The right item at the moment a task starts.',
              },
            },
          ],
        },
        {
          type: 'comparison',
          options: [
            {
              title: 'A page to browse',
              tag: 'Direction A',
              text: 'A destination that holds every shared item a firm has made.',
              outcome:
                'Clear and complete, but it asked lawyers to leave their work to find a tool.',
            },
            {
              title: 'A shortcut in every composer',
              tag: 'Shipped',
              chosen: true,
              text: 'The same items, surfaced where the work already starts.',
              outcome: 'Brings the right item to the moment a task starts.',
            },
          ],
        },
        { type: 'statement', title: 'Key design considerations' },
        {
          type: 'checklist',
          items: [
            'Organise items the way lawyers already think: by practice group.',
            "Show who owns each item and whether it's verified.",
            'Keep sharing open, but make verification curated.',
            'Make Library available where work already happens.',
          ],
        },
      ],
    },
    {
      id: 'prototyping-and-testing',
      label: 'Prototyping and Testing',
      eyebrow: 'Prototyping and Testing',
      heading: 'Testing the “/” menu in everyday tasks',
      lead: 'I tested the menu with everyday tasks such as reviewing an NDA or drafting a client summary. The focus was on whether lawyers found the right item without leaving their work, and whether they could tell which items were verified.',
      blocks: [
        {
          type: 'media',
          kind: 'video',
          tone: 'green',
          label: 'Video · Test session',
          title: 'Everyday tasks with the “/” menu',
          caption: {
            lead: 'Test session.',
            text: 'Reviewing an NDA and drafting a client summary with Library items.',
          },
        },
        { type: 'statement', title: 'Key user insights' },
        {
          type: 'checklist',
          items: [
            "Lawyers expected their own practice group's items first.",
            'A verified label mattered more than how often an item was used.',
            'Keyboard selection made the menu feel like part of writing, not a separate tool.',
          ],
        },
      ],
    },
    {
      id: 'design-decisions',
      label: 'Design Decisions',
      eyebrow: 'Design Decisions',
      heading: 'Bring Library to the work',
      blocks: [
        {
          type: 'callout',
          label: 'Key design decision',
          title: 'Library comes to the work, instead of sending people to Library.',
          text: "Typing “/” in any Nova composer shows Library items ranked by the user's practice group, then by verification, then by their own history.",
        },
        {
          type: 'decisions',
          items: [
            {
              title: 'Practice group first',
              text: 'The main way into Library is the practice group, with task and type as secondary filters.',
              why: 'it matches how lawyers sort their own work.',
            },
            {
              title: 'Verified items rank first',
              text: "Verification by a practice group's curators ranks above popularity.",
              why: 'lawyers trust who made an item more than how many people used it.',
            },
            {
              title: 'Open sharing, curated trust',
              text: 'Anyone can share an item, but only curators can verify it.',
              why: 'a gate on sharing would slow contribution; a gate on verification keeps the bar for what people rely on.',
            },
          ],
        },
      ],
    },
    {
      id: 'designing-for-governance',
      label: 'Designing for Governance',
      eyebrow: 'Designing for Governance',
      heading: 'A lifecycle that keeps shared work current',
      lead: "A shared library only works if people trust it's up to date, so items move through a light review lifecycle that mirrors how firms already maintain precedents.",
      blocks: [
        {
          type: 'featureGrid',
          columns: 5,
          dots: true,
          items: [
            { title: 'Personal', text: 'Saved for your own use.' },
            { title: 'Shared', text: 'Shared with a group, not yet reviewed.' },
            { title: 'Verified', text: 'Reviewed and signed off by a curator.' },
            { title: 'Needs update', text: 'Flagged by age or a changed source.' },
            { title: 'Archived', text: 'Retired, but kept for matters that used it.' },
          ],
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
              title: 'Follow usage over intent',
              text: 'We planned a destination and learned that people wanted a shortcut.',
            },
            {
              title: 'Structure is a product decision',
              text: 'Getting the structure right made the interface simple.',
            },
            {
              title: 'Trust needs a name',
              text: 'Every verified item shows who verified it, never just “the system”.',
            },
          ],
        },
      ],
    },
  ],
}
