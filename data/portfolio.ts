export interface ProjectItem {
  number: string
  slug: string
  title: string
  image?: string
  category: string
  summary: string
  process: string[]
}

export interface SideQuestGalleryItem {
  src: string
  caption: string
}

export interface SideQuest {
  id: string
  number: string
  title: string
  hoverTitle?: string
  tag: string
  image?: string
  placeholderLabel?: string
  alt: string
  summary: string
  notes: string[]
  gallery?: SideQuestGalleryItem[]
}

export const projects: ProjectItem[] = [
  {
    number: '01',
    slug: 'sponge-divers',
    title: 'Sponge Divers',
    image: '/W1.webp',
    category: 'VR Experience / Game Design',
    summary:
      'A VR simulation set in 1926 Florida, following a sponge diver through four stages: boarding, travelling to the dive site, collecting sponges, and returning.',
    process: [
      'Established the 1926 Florida setting and the diver’s journey.',
      'Designed the boarding, travel, dive, collection, and return stages.',
      'Built an immersive underwater environment for sponge collection.',
      'Used Unity, Blender, Figma, and GitHub throughout the experience.',
    ],
  },
  {
    number: '02',
    slug: 'inkiosk',
    title: 'Inkiosk',
    image: '/W2.webp',
    category: 'Product Design / UI-UX Design',
    summary:
      'A 24/7 self-service printing kiosk with multiple paper sizes and types, real-time previews, and QR-based uploads for a faster, student-controlled printing experience.',
    process: [
      'Mapped the end-to-end printing flow for student use.',
      'Designed paper selection, upload, preview, and print confirmation screens.',
      'Created a QR-based upload flow for fast document transfer.',
      'Focused the interface on clear, immediate status and print controls.',
    ],
  },
  {
    number: '03',
    slug: 'seven-deadly-sins',
    title: '7 Deadly Sins',
    image: '/W3.webp',
    category: 'Physical Computing / Immersive Media Design',
    summary:
      'An interactive experience exploring the Seven Deadly Sins, where players select a sin through a ring, answer a questionnaire, and receive a judgment through projection mapping.',
    process: [
      'Created a ring interaction for selecting one of the Seven Deadly Sins.',
      'Designed a questionnaire that informs each participant’s result.',
      'Built physical controls and connected them to the interactive experience.',
      'Used projection mapping to present the final judgment.',
    ],
  },
]

export const sideQuests: SideQuest[] = [
  {
    id: 'side-quest-01',
    number: '01',
    title: 'Side Quest 01',
    hoverTitle: 'Quest 01 · Study',
    tag: 'Visual Experiment',
    image: '/side-quest-01.webp',
    placeholderLabel: 'IMAGE PLACEHOLDER 01',
    alt: 'Side Quest 01 preview',
    summary: 'Add your notes, process breakdown, and extra visuals for Side Quest 01 here.',
    notes: [
      'Initial concept sketch and visual direction notes.',
      'Key experiments, tools used, and what worked or surprised you.',
    ],
  },
  {
    id: 'side-quest-02',
    number: '02',
    title: 'Side Quest 02',
    hoverTitle: 'Quest 02 · Sketch',
    tag: 'Visual Experiment',
    image: '/side-quest-02.webp',
    placeholderLabel: 'IMAGE PLACEHOLDER 02',
    alt: 'Side Quest 02 preview',
    summary: 'Add your notes, process breakdown, and extra visuals for Side Quest 02 here.',
    notes: [
      'Initial concept sketch and visual direction notes.',
      'Key experiments, tools used, and what worked or surprised you.',
    ],
  },
  {
    id: 'side-quest-03',
    number: '03',
    title: 'Side Quest 03',
    hoverTitle: 'Quest 03 · Study',
    tag: 'Visual Experiment',
    image: '/side-quest-03.webp',
    placeholderLabel: 'IMAGE PLACEHOLDER 03',
    alt: 'Side Quest 03 preview',
    summary: 'Add your notes, process breakdown, and extra visuals for Side Quest 03 here.',
    notes: [
      'Initial concept sketch and visual direction notes.',
      'Key experiments, tools used, and what worked or surprised you.',
    ],
  },
  {
    id: 'side-quest-04',
    number: '04',
    title: 'Side Quest 04',
    hoverTitle: 'Quest 04 · Shader',
    tag: 'Visual Experiment',
    image: '/side-quest-04.webp',
    placeholderLabel: 'IMAGE PLACEHOLDER 04',
    alt: 'Side Quest 04 preview',
    summary: 'Add your notes, process breakdown, and extra visuals for Side Quest 04 here.',
    notes: [
      'Initial concept sketch and visual direction notes.',
      'Key experiments, tools used, and what worked or surprised you.',
    ],
  },
  {
    id: 'side-quest-05',
    number: '05',
    title: 'Side Quest 05',
    hoverTitle: 'Quest 05 · Prototype',
    tag: 'Visual Experiment',
    image: '/side-quest-05.webp',
    placeholderLabel: 'IMAGE PLACEHOLDER 05',
    alt: 'Side Quest 05 preview',
    summary: 'Add your notes, process breakdown, and extra visuals for Side Quest 05 here.',
    notes: [
      'Initial concept sketch and visual direction notes.',
      'Key experiments, tools used, and what worked or surprised you.',
    ],
  },
  {
    id: 'side-quest-06',
    number: '06',
    title: 'Side Quest 06',
    hoverTitle: 'Quest 06 · 3D Form',
    tag: 'Visual Experiment',
    image: '/side-quest-06.webp',
    placeholderLabel: 'IMAGE PLACEHOLDER 06',
    alt: 'Side Quest 06 preview',
    summary: 'Add your notes, process breakdown, and extra visuals for Side Quest 06 here.',
    notes: [
      'Initial concept sketch and visual direction notes.',
      'Key experiments, tools used, and what worked or surprised you.',
    ],
  },
  {
    id: 'side-quest-07',
    number: '07',
    title: 'Side Quest 07',
    hoverTitle: 'Quest 07 · Audio-Visual',
    tag: 'Visual Experiment',
    image: '/side-quest-07.webp',
    placeholderLabel: 'IMAGE PLACEHOLDER 07',
    alt: 'Side Quest 07 preview',
    summary: 'Add your notes, process breakdown, and extra visuals for Side Quest 07 here.',
    notes: [
      'Initial concept sketch and visual direction notes.',
      'Key experiments, tools used, and what worked or surprised you.',
    ],
  },
  {
    id: 'side-quest-08',
    number: '08',
    title: 'Side Quest 08',
    hoverTitle: 'Quest 08 · Layout Lab',
    tag: 'Visual Experiment',
    image: '/side-quest-08.webp',
    placeholderLabel: 'IMAGE PLACEHOLDER 08',
    alt: 'Side Quest 08 preview',
    summary: 'Add your notes, process breakdown, and extra visuals for Side Quest 08 here.',
    notes: [
      'Initial concept sketch and visual direction notes.',
      'Key experiments, tools used, and what worked or surprised you.',
    ],
  },
  {
    id: 'side-quest-09',
    number: '09',
    title: 'Side Quest 09',
    hoverTitle: 'Quest 09 · Archive',
    tag: 'Visual Experiment',
    image: '/side-quest-09.webp',
    placeholderLabel: 'IMAGE PLACEHOLDER 09',
    alt: 'Side Quest 09 preview',
    summary: 'Add your notes, process breakdown, and extra visuals for Side Quest 09 here.',
    notes: [
      'Initial concept sketch and visual direction notes.',
      'Key experiments, tools used, and what worked or surprised you.',
    ],
  },
]