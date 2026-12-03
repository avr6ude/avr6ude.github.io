export interface Project {
  name: string
  description: string
  tags: string[]
  url: string
  source?: string
  urlLabel?: string
  extraLinks?: { label: string, url: string }[]
  color: 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'danger' | 'muted'
  featured?: boolean
}

export const projects: Project[] = [
  {
    name: 'wishlistful',
    description: 'A simple app to make and share wishlists for birthdays, new homes, or any other occasion.',
    tags: ['web', 'app', 'rust'],
    url: 'https://wishlistful.avrdu.de',
    color: 'primary',
    featured: true,
  },
  {
    name: 'Game of Slop',
    description: "A Conway's Game of Life variant where AI-slop species fight for dominance in a Windows 98-style interface.",
    tags: ['web', 'game', 'react'],
    url: 'https://slop.avrdu.de',
    source: 'https://github.com/avr6ude/gameofslop',
    color: 'secondary',
  },
  {
    name: 'casky',
    description: 'An app for batch installing Mac apps via Homebrew.',
    tags: ['macos', 'app', 'swiftui'],
    url: 'https://casky.app',
    source: 'https://github.com/avr6ude/casky',
    color: 'info',
  },
  {
    name: 'Blomo',
    description: 'One inbox for the email accounts you already have (Gmail for now, more providers coming) that shows no ads and never sells your data.',
    tags: ['web', 'ios', 'macos', 'app'],
    url: 'https://blomo.app',
    color: 'accent',
  },
  {
    name: 'Domobro',
    description: 'Watches property sites across Europe and sends you new rentals and homes for sale that match your search about a minute after they go up.',
    tags: ['telegram', 'app'],
    url: 'https://domobro.app',
    color: 'success',
  },
  {
    name: 'IINA Remote',
    description: 'Control IINA on your Mac from an iPhone, an Apple Watch or any browser on the same network.',
    tags: ['ios', 'app', 'plugin'],
    url: 'https://apps.apple.com/app/id6825027883',
    urlLabel: 'app store',
    extraLinks: [{ label: 'plugin', url: 'https://github.com/avr6ude/iina-remote' }],
    color: 'info',
  },
  {
    name: 'stop using SSR',
    description: 'Manifesto on why you should not use SSR.',
    tags: ['web', 'site'],
    url: 'https://stopusingssr.com',
    color: 'accent',
  },
  {
    name: 'simmer',
    description: 'WIP iOS kitchen assistant with meal planing, a recipe browser and grocery list generation.',
    tags: ['ios', 'app', 'swift'],
    url: 'https://simmer.avrdu.de',
    color: 'success',
  },
  {
    name: '@neobrut-vue/core',
    description: 'Neobrutalism components for Vue 3.',
    tags: ['npm', 'library', 'vue'],
    url: 'https://neobrut.avrdu.de',
    source: 'https://github.com/avr6ude/neobrut-vue',
    color: 'danger',
  },
  {
    name: 'avrdu.de',
    description: 'My page to show off stuff.',
    tags: ['web', 'site', 'nuxt'],
    url: 'https://avrdu.de',
    source: 'https://github.com/avr6ude/avrdu.de',
    color: 'muted',
  },
]
