export interface ProjectItem {
  number: string
  slug: string
  title: string
  image: string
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
    image: '/9749d238-replacement-image-1.png',
  },
  {
    number: '02',
    slug: 'inkiosk',
    title: 'Inkiosk',
    image: '/9749d238-replacement-image-2.png',
  },
  {
    number: '03',
    slug: 'seven-deadly-sins',
    title: '7 Deadly Sins',
    image: '/9749d238-replacement-image-3.png',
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