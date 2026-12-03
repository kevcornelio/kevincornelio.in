import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import ListLayout from '@/layouts/ListLayoutWithTags'
import { blogCategories, BlogCategory } from '@/data/blogCategories'

export default function CategoryPage({ category }: { category: BlogCategory }) {
  const { title } = blogCategories.find((c) => c.slug === category)!
  const posts = allCoreContent(sortPosts(allBlogs)).filter(
    (post) => (post.category || 'personal') === category
  )
  return <ListLayout posts={posts} title={title} activeCategory={category} />
}
