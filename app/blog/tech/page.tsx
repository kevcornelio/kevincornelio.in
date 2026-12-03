import { genPageMetadata } from 'app/seo'
import CategoryPage from '../CategoryPage'

export const metadata = genPageMetadata({
  title: 'Security & Tech',
  description: 'Security operations, detection engineering, and AI.',
})

export default function Page() {
  return <CategoryPage category="tech" />
}
