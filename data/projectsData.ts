interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
}

const projectsData: Project[] = [
  {
    title: 'Zeke AI',
    description: `My AI product studio. AI that does the work, not just the talking: assistants
    that handle everyday tasks and always ask before they act. Builds Simba, a personal chief of
    staff for email, calendar and investments, plus practical AI for small businesses: WhatsApp
    assistants, websites with AI chat, and office automation.`,
    imgSrc: '/static/images/projects/zeke-ai.jpg',
    href: 'https://zeke-ai.com',
  },
  {
    title: 'Wassup MLR',
    description: `Mangalore's AI food guide. Tell it your mood or craving and it finds you the
    perfect dish and spot — real recommendations from local foodies, served up by AI. Built with
    React, Supabase, and retrieval-augmented chat over community reviews.`,
    imgSrc: '/static/images/projects/wassup-mlr.jpg',
    href: 'https://www.wasp-mlr.com',
  },
]

export default projectsData
