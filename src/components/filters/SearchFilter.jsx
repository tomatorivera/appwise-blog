import { Search } from 'react-feather'
import { useNavigate, useSearchParams } from 'react-router-dom'

const SearchFilter = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const handleSubmit = (event) => {
    event.preventDefault()

    const busqueda = event.target.search.value
    const params = new URLSearchParams(searchParams)
    params.set('search', busqueda)

    navigate(`/blog?${params.toString()}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full md:w-auto items-center justify-center gap-1 bg-gray-100 px-2 py-1 rounded-2xl"
    >
      <Search size={16} className="text-slate-500" />
      <input
        type="text"
        placeholder="Search a post..."
        name="search"
        id="search"
        className="flex-1 bg-transparent focus:outline-0 focus:border-0 p-1"
      />
    </form>
  )
}

export default SearchFilter
