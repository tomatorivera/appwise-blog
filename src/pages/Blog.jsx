import { useSearchParams } from 'react-router-dom'
import { mockPosts } from '../data/mockData'
import PostList from '../components/post/PostList'
import Sidebar from '../components/sidebar/Sidebar'
import SidebarSection from '../components/sidebar/SidebarSection'
import SearchFilter from '../components/filters/SearchFilter'
import CategoriesFilter from '../components/filters/CategoriesFilter'
import PropertiesFilter from '../components/filters/PropertiesFilter'

const Blog = () => {
  const [searchParams] = useSearchParams()
  const search = searchParams.get('search')
  const category = searchParams.get('cat')
  const sort = searchParams.get('sort')

  const recentPostsSorted = [...mockPosts]
    .filter((p) => !p.isFeatured)
    .filter(
      (p) => !search || p.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter(
      (p) =>
        !category || category === 'general' || p.category.includes(category)
    )
    .sort((a, b) => {
      const dateA = new Date(a.createdAt)
      const dateB = new Date(b.createdAt)

      if (sort && sort === 'newest') return dateB - dateA
      else if (sort === 'older') return dateA - dateB

      return 0
    })

  return (
    <main className="grid grid-cols-[1fr_auto] gap-x-10 gap-y-7 pb-10">
      <h1 className="text-2xl col-span-2">Blog de desarrollo</h1>

      <PostList
        posts={recentPostsSorted}
        className={'flex flex-col gap-y-10'}
      />

      <Sidebar className="w-62.5">
        <SidebarSection title="Buscar">
          <SearchFilter />
        </SidebarSection>
        <SidebarSection title="Filtrar">
          <PropertiesFilter />
        </SidebarSection>
        <SidebarSection title="Categorías">
          <CategoriesFilter />
        </SidebarSection>
      </Sidebar>
    </main>
  )
}

export default Blog
