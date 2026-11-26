export default {
  slug: 'knowledge-base',
  title: 'Knowledge Base',
  status: 'Live now',
  accent: 'violet',
  headline: 'One assistant for the whole practice group, without breaking who can see what',
  hero: {
    kind: 'image',
    tone: 'violet',
    label: 'Image · Knowledge Base',
    title: 'Assistants in Nova',
  },
  meta: [
    { label: 'Role', value: 'Product Designer' },
    { label: 'Collaborators', value: 'Knowledge lawyers and internal stakeholders' },
    { label: 'Scope', value: 'User interviews, co-design, permissions UX and prototype testing' },
  ],
  intro:
    'Knowledge lawyers wanted to share one AI assistant with their whole group. I designed a permissions-aware sharing experience, so colleagues can share an assistant without exposing confidential sources.',
  next: 'library',
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      eyebrow: 'Overview',
      heading:
        'How might a practice group share one AI assistant without exposing confidential sources?',
      lead: "I focused on understanding knowledge lawyers' workflows, identifying the challenges associated with different document permissions, and exploring how the sharing experience could be made safer and more transparent.",
      blocks: [
        {
          type: 'featureGrid',
          columns: 3,
          items: [
            {
              title: 'User interviews',
              text: 'Understanding workflows and concerns about restricted information.',
            },
            {
              title: 'Co-design',
              text: 'Turning user needs and business constraints into requirements.',
            },
            {
              title: 'Prototype testing',
              text: 'Validating the experience with permission scenarios.',
            },
          ],
        },
        {
          type: 'statement',
          title: "Problem: A shared assistant could reveal what a colleague isn't allowed to open.",
          text: 'Knowledge lawyers wanted to share a single AI assistant with their entire group. However, its sources included documents with different access permissions, creating a risk of exposing confidential information to colleagues who were not authorised to access it.',
        },
        {
          type: 'media',
          kind: 'image',
          tone: 'cream',
          label: 'The risk',
          title: 'One assistant, sources with different permissions, readers with different access',
          caption: {
            lead: 'Illustrative.',
            text: 'The same assistant serves colleagues who are allowed to see different documents.',
          },
        },
        {
          type: 'statement',
          title: 'Opportunity: Make permissions part of every answer.',
          text: "If answers followed each reader's existing document permissions, one assistant could serve the whole group safely.",
        },
      ],
    },
    {
      id: 'solution',
      label: 'Solution',
      eyebrow: 'Solution',
      heading:
        'Introducing permissions-aware sharing: answers follow the reader, not the creator',
      lead: "Colleagues share the same AI assistant, while each reader's answers are based only on sources they are authorised to access.",
      blocks: [
        {
          type: 'media',
          kind: 'image',
          tone: 'violet',
          label: 'Live demo',
          title: 'Recreated with demo data to protect client confidentiality',
          caption: {
            lead: 'In the demo:',
            text: "switch between the creator, a partner and a trainee. The same question gets different sources, and the trainee is told some aren't available without being told which.",
          },
        },
      ],
    },
    {
      id: 'core-flows',
      label: 'Core Flows',
      eyebrow: 'Core Flows',
      heading: 'Two points in the experience',
      blocks: [
        {
          type: 'media',
          kind: 'video',
          tone: 'violet',
          label: 'Video · Walkthrough',
          title: 'Sharing an assistant with a practice group',
          caption: {
            lead: 'Walkthrough.',
            text: 'A creator shares an assistant, then a partner and a trainee ask the same question.',
          },
        },
        {
          type: 'featureGrid',
          columns: 2,
          items: [
            {
              title: 'Before sharing: creators see that some sources are restricted',
              text: 'This helps them anticipate potential differences in what colleagues can access.',
            },
            {
              title: 'When using the assistant: “Some sources in this assistant aren’t available to you.”',
              text: 'Readers learn that some sources are unavailable, without being told which documents are restricted.',
            },
          ],
        },
        {
          type: 'media',
          kind: 'image',
          tone: 'violet',
          label: 'Image · Permission views',
          title: 'The same question, three levels of access',
        },
        {
          type: 'featureGrid',
          columns: 2,
          items: [
            {
              title: 'Restricted sources, before sharing',
              text: "The creator sees how many files some colleagues can't open.",
            },
            {
              title: 'Full access',
              text: "A partner's answer can cite the restricted matter memo.",
            },
            {
              title: 'Limited access',
              text: "A trainee gets an answer from open sources only, and is told some sources aren't available.",
            },
          ],
        },
        {
          type: 'paragraph',
          lead: 'Creator-facing and reader-facing views.',
          text: 'The creator is warned about restricted sources before sharing; readers are told some sources are unavailable, without naming them.',
        },
      ],
    },
    {
      id: 'research',
      label: 'Research',
      eyebrow: 'Research',
      heading: "What users needed before they'd share an assistant",
      lead: "I interviewed users to understand their current workflows and the challenges they faced when working with sources that had different access permissions. The interviews explored users' expectations of a shared assistant, their concerns about restricted information, and what they needed to feel confident sharing an assistant with colleagues.",
      blocks: [
        {
          type: 'rows',
          items: [
            {
              title: 'Incomplete answers',
              text: "Users were concerned that colleagues might receive incomplete answers if some of the assistant's sources were inaccessible to them.",
            },
            {
              title: 'Confidentiality risks',
              text: 'Users were concerned that colleagues might gain access to confidential information when an assistant included sources they were not authorised to view.',
            },
          ],
        },
        {
          type: 'media',
          kind: 'image',
          tone: 'violet',
          label: 'Image · Research',
          title: 'Interview synthesis',
          caption: {
            lead: 'Interview synthesis.',
            text: 'Concerns about incomplete answers and confidentiality grouped from user interviews.',
          },
        },
      ],
    },
    {
      id: 'exploring-directions',
      label: 'Exploring Directions',
      eyebrow: 'Exploring Directions',
      heading: 'Co-designing the requirements with stakeholders',
      lead: 'Building on the interview findings, I collaborated with stakeholders to explore how the sharing experience could address these concerns. We discussed different permission scenarios, considered confidentiality requirements, and explored ways to help users understand access limitations when sharing an AI assistant.',
      blocks: [
        {
          type: 'paragraph',
          text: 'The discussions helped translate user needs and business constraints into design requirements for a permissions-aware sharing experience.',
        },
        { type: 'statement', title: 'Key design considerations' },
        {
          type: 'checklist',
          items: [
            "Respect each user's existing document permissions.",
            'Help creators understand access restrictions before sharing.',
            'Communicate source limitations without revealing confidential information.',
          ],
        },
        {
          type: 'media',
          kind: 'image',
          tone: 'violet',
          label: 'Image · Co-design',
          title: 'Mapping permission scenarios with stakeholders',
          caption: {
            lead: 'Co-design session.',
            text: 'Permission scenarios used to turn user needs and constraints into requirements.',
          },
        },
      ],
    },
    {
      id: 'prototyping-and-testing',
      label: 'Prototyping and Testing',
      eyebrow: 'Prototyping and Testing',
      heading: 'Testing with permission scenarios',
      lead: 'I tested the sharing experience using scenarios involving sources with different access permissions. The focus was on whether users understood how permissions affected answers and whether the interface communicated access limitations clearly.',
      blocks: [
        {
          type: 'mediaGrid',
          columns: 2,
          items: [
            {
              kind: 'image',
              tone: 'violet',
              label: 'Image · Test scenario',
              title: 'Creator view before sharing',
              caption: {
                lead: 'Creator scenario.',
                text: 'Understanding restricted sources before sharing.',
              },
            },
            {
              kind: 'image',
              tone: 'violet',
              label: 'Image · Test scenario',
              title: 'Reader view with limited access',
              caption: {
                lead: 'Reader scenario.',
                text: 'Understanding why some sources are unavailable.',
              },
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'Users understood the experience, and no major design changes were needed after testing.',
        },
      ],
    },
    {
      id: 'design-decisions',
      label: 'Design Decisions',
      eyebrow: 'Design Decisions',
      heading: "Answers follow the reader's permissions, not the creator's",
      lead: 'The challenge was to make permission-related limitations clear without exposing confidential information or making sharing unnecessarily complicated.',
      blocks: [
        {
          type: 'callout',
          label: 'Key design decision',
          title: "Answers follow the reader's permissions, not the creator's.",
          text: "This allows colleagues to share the same AI assistant while ensuring that each reader's answers are based only on sources they are authorised to access.",
        },
      ],
    },
    {
      id: 'designing-for-confidentiality',
      label: 'Designing for Confidentiality',
      eyebrow: 'Designing for Confidentiality',
      heading: 'Balancing transparency with confidentiality',
      lead: 'Showing no message could leave readers confused when answers differ, while identifying restricted documents could reveal sensitive information. The chosen wording communicates the limitation without naming the documents.',
      blocks: [
        {
          type: 'comparison',
          options: [
            {
              title: 'Show no message',
              tag: 'Option',
              text: "Readers could be left confused when their answers differ from a colleague's.",
            },
            {
              title: 'Name the restricted documents',
              tag: 'Option',
              text: 'Identifying restricted documents could reveal sensitive information.',
            },
            {
              title: 'A general message',
              tag: 'Chosen',
              chosen: true,
              text: 'Communicates the limitation without naming the documents.',
            },
          ],
        },
      ],
    },
    {
      id: 'reflection',
      label: 'Reflection',
      eyebrow: 'Reflection',
      heading: 'Outcome',
      blocks: [
        {
          type: 'paragraph',
          text: 'The work resulted in a permissions-aware sharing experience that allows colleagues to share an AI assistant while ensuring that answers are based only on sources each reader is authorised to access.',
        },
        {
          type: 'paragraph',
          text: 'Creators can identify access restrictions before sharing, while readers are informed when some sources are unavailable to them without being shown which documents are restricted.',
        },
      ],
    },
  ],
}
