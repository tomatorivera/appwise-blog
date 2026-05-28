import { useNavigate, useSearchParams } from 'react-router-dom'
import { mockPosts } from '../../data/mockData'

const CategoriesFilter = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  // Obtiene las categorías de los posts
  const categories = mockPosts.reduce(
    (acc, post) =>
      acc.includes(post.category) ? acc : acc.concat(post.category),
    []
  )

  const handleFilter = (category) => {
    const params = new URLSearchParams(searchParams)
    params.set('cat', category)

    navigate(`/blog?${params.toString()}`)
  }

  return (
    <div>
      <button
        onClick={() => handleFilter('general')}
        className="underline block mb-1.5 cursor-pointer"
      >
        Todas
      </button>

      {categories.map((category, index) => {
        return (
          <button
            key={index}
            onClick={() => handleFilter(category)}
            className="underline block mb-1.5 cursor-pointer"
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}

export default CategoriesFilter
