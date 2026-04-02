export interface HumorTaxonomyItem {
  id: string
  name: string
  description: string
}

export interface HumorTaxonomyGroup {
  id: string
  title: string
  description: string
  items: HumorTaxonomyItem[]
}

export const humorTaxonomyGroups: HumorTaxonomyGroup[] = [
  {
    id: 'dry-and-sharp',
    title: 'Dry & sharp',
    description: 'Common text-first humor styles that work well in chat, writing, and assistants.',
    items: [
      {
        id: 'sarcasm',
        name: 'Sarcasm',
        description: 'Ironic humor that says the opposite of the obvious in a playful, signposted way.',
      },
      {
        id: 'deadpan',
        name: 'Deadpan',
        description: 'Flat, emotionless delivery that makes an absurd line sound completely normal.',
      },
      {
        id: 'observational',
        name: 'Observational',
        description: 'Humor built from everyday habits, social rituals, and annoyingly familiar behavior.',
      },
      {
        id: 'wit',
        name: 'Wit',
        description: 'Quick, clever phrasing that lands through precision, intelligence, and timing.',
      },
      {
        id: 'one-liners',
        name: 'One-liners',
        description: 'Short jokes with minimal setup and a fast punchy payoff.',
      },
    ],
  },
  {
    id: 'transformative-and-weird',
    title: 'Transformative & weird',
    description: 'Styles that twist reality, bend structure, or play with the medium itself.',
    items: [
      {
        id: 'satire',
        name: 'Satire',
        description: 'Uses humor to criticize systems, culture, politics, or social habits.',
      },
      {
        id: 'parody',
        name: 'Parody',
        description: 'Copies a known style or genre in an exaggerated way to make fun of it.',
      },
      {
        id: 'absurdist',
        name: 'Absurdist',
        description: 'Breaks logic on purpose and treats nonsense as if it were perfectly reasonable.',
      },
      {
        id: 'surreal',
        name: 'Surreal',
        description: 'Leans into dream logic, weird juxtapositions, and impossible images.',
      },
      {
        id: 'meta-humor',
        name: 'Meta humor',
        description: 'Self-aware humor where part of the joke is that everyone knows it is a joke.',
      },
    ],
  },
  {
    id: 'social-and-emotional',
    title: 'Social & emotional',
    description: 'Humor is also about how a joke behaves socially, not just how it sounds.',
    items: [
      {
        id: 'light-playful',
        name: 'Light / playful humor',
        description: 'Low-stakes, friendly humor designed to charm, relax, and keep the mood easy.',
      },
      {
        id: 'dark-humor',
        name: 'Dark humor',
        description: 'Finds comedy in taboo or serious topics, usually through irony and discomfort.',
      },
      {
        id: 'self-deprecating',
        name: 'Self-deprecating humor',
        description: 'Makes the speaker the target in a way that feels relatable rather than tragic.',
      },
      {
        id: 'affiliative',
        name: 'Affiliative humor',
        description: 'Humor used to bond with other people, ease tension, and make the room feel warmer.',
      },
      {
        id: 'roast-teasing',
        name: 'Roast / teasing humor',
        description: 'Playful mockery that can be funny when trust exists, but dangerous without boundaries.',
      },
    ],
  },
  {
    id: 'themes-and-domains',
    title: 'Themes & domains',
    description: 'People also describe humor by subject matter, audience, and community context.',
    items: [
      {
        id: 'sports-humor',
        name: 'Sports humor',
        description: 'Jokes about teams, fandom, rivalries, commentary, and athletic drama.',
      },
      {
        id: 'workplace-humor',
        name: 'Workplace humor',
        description: 'Comedy about meetings, bosses, office rituals, and professional absurdity.',
      },
      {
        id: 'tech-humor',
        name: 'Tech humor',
        description: 'Builds on bugs, deploys, product culture, startups, and programmer pain.',
      },
      {
        id: 'relationship-humor',
        name: 'Relationship humor',
        description: 'Focuses on dating, marriage, family dynamics, and emotional misunderstandings.',
      },
      {
        id: 'topical-humor',
        name: 'Topical humor',
        description: 'Draws from current events, trends, headlines, and the mood of the moment.',
      },
    ],
  },
]
