import { useNavigate, useSearchParams } from 'react-router-dom'

const PropertiesFilter = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const handleChange = (event) => {
    if (event.target.checked) {
      const filter = event.target.id
      const params = new URLSearchParams(searchParams)
      params.set('sort', filter)

      navigate(`/blog?${params.toString()}`)
    }
  }

  return (
    <div>
      <section className="flex items-center gap-2 mb-1.5">
        <input
          type="radio"
          name="properties-filter"
          id="newest"
          onChange={handleChange}
        />
        <label htmlFor="newest">Más recientes</label>
      </section>
      <section className="flex items-center gap-2 mb-1.5">
        <input
          type="radio"
          name="properties-filter"
          id="popular"
          onChange={handleChange}
        />
        <label htmlFor="popular">Más populares</label>
      </section>
      <section className="flex items-center gap-2 mb-1.5">
        <input
          type="radio"
          name="properties-filter"
          id="trend"
          onChange={handleChange}
        />
        <label htmlFor="trend">Tendencias</label>
      </section>
      <section className="flex items-center gap-2 mb-1.5">
        <input
          type="radio"
          name="properties-filter"
          id="older"
          onChange={handleChange}
        />
        <label htmlFor="older">Más antiguos</label>
      </section>
    </div>
  )
}

export default PropertiesFilter
