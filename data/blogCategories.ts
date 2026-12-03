// Blog sections. Set `category: 'tech'` or `category: 'personal'` in a post's frontmatter.
// Posts without a category are treated as personal.
export type BlogCategory = 'tech' | 'personal'

export const blogCategories: { slug: BlogCategory; title: string; description: string }[] = [
  {
    slug: 'tech',
    title: 'Security & Tech',
    description: 'Security operations, detection engineering, and AI.',
  },
  {
    slug: 'personal',
    title: 'Personal',
    description: 'Travel, food, poetry, and life outside work.',
  },
]
