export type ComponentCategory =
  | 'All'
  | 'Heroes'
  | 'Shaders'
  | 'AI chats'
  | 'Buttons'
  | 'Cards'
  | 'Navigation'
  | 'Text'
  | 'Pricing'
  | 'CTAs'
  | 'Footers'
  | 'Sign-in'
  | 'Dashboards'
  | 'Testimonials'
  | 'Transitions'

export type LibraryTab =
  | 'components'
  | 'templates'
  | 'themes'
  | 'shaders'
  | 'ai'
  | 'svg'
  | 'prompts'

export type ResourceCategory =
  | 'All'
  | 'UI Libraries'
  | 'Motion & 60fps'
  | 'AI UI & Agents'
  | 'SaaS & Landing'
  | 'Icons & Logos'
  | 'Prompts & Tools'

export type AppRoute =
  | 'home'
  | 'library'
  | 'collections'
  | 'docs'
  | 'inspo'
  | 'curated'
  | 'saved'

export interface PropControl {
  key: string
  label: string
  type: 'text' | 'select' | 'range' | 'boolean'
  defaultValue: string | number | boolean
  options?: string[]
  min?: number
  max?: number
  step?: number
}

export interface RegistryComponent {
  id: string
  slug: string
  name: string
  category: Exclude<ComponentCategory, 'All'>
  description: string
  author: {
    name: string
    handle: string
    badge?: string
    color: string
  }
  tags: string[]
  dependencies: string[]
  installs: number
  likes: number
  publishedDate: string
  isNew?: boolean
  isOriginKit?: boolean
  inspiredBy: string
  cliCommand: string
  aiPrompt: string
  code: string
  controls: PropControl[]
}

export interface CuratedResource {
  id: string
  name: string
  url: string
  domain: string
  category: Exclude<ResourceCategory, 'All'>
  description: string
  highlights: string[]
  badge?: string
  accent: string
  likes: number
  masonryRatio?: 'tall' | 'square' | 'wide'
  isUserSubmitted?: boolean
}

export interface IconAsset {
  id: string
  name: string
  category: 'Brand' | 'UI' | 'AI' | 'Motion'
  svg: string
  tags: string[]
}

export interface PromptTemplate {
  id: string
  title: string
  category: 'Landing Page' | 'AI Chat UI' | 'Motion System' | 'SaaS Dashboard' | 'Design Critique'
  model: string
  description: string
  prompt: string
  tags: string[]
  likes: number
}
