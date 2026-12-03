import { genPageMetadata } from 'app/seo'
import CategoryPage from '../CategoryPage'

export const metadata = genPageMetadata({
  title: 'Personal',
  description: 'Travel, food, poetry, and life outside work.',
})

export default function Page() {
  return <CategoryPage category="personal" />
}
