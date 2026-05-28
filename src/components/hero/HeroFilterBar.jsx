import { Link } from 'react-router-dom'
import SearchFilter from '../filters/SearchFilter'

const HeroFilterBar = () => {
  return (
    <nav className="my-4 bg-white flex flex-col md:flex-row justify-between items-center p-3 rounded-4xl shadow-lg gap-6">
      <ul className="flex flex-col flex-wrap gap-7 flex-1 items-center md:flex-row w-full md:w-auto border-b-2 md:border-b-0 md:border-e-2 pb-3 md:pb-0">
        <li>
          <Link
            to="/blog"
            className="bg-blue-800 py-2 px-3 text-white rounded-4xl hover:bg-blue-600 transition-colors"
          >
            Todos los posts
          </Link>
        </li>
        <li>
          <Link to="/blog" className="hover:text-slate-600 transition-colors">
            Diseño web
          </Link>
        </li>
        <li>
          <Link to="/blog" className="hover:text-slate-600 transition-colors">
            Desarollo
          </Link>
        </li>
        <li>
          <Link to="/blog" className="hover:text-slate-600 transition-colors">
            Bases de datos
          </Link>
        </li>
        <li>
          <Link to="/blog" className="hover:text-slate-600 transition-colors">
            Motores de búsqueda
          </Link>
        </li>
        <li>
          <Link to="/blog" className="hover:text-slate-600 transition-colors">
            Marketing
          </Link>
        </li>
      </ul>

      <SearchFilter />
    </nav>
  )
}

export default HeroFilterBar
