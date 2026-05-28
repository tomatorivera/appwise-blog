import { Link } from 'react-router-dom'
import appwiseLogo from '../../assets/appwise-logo.png'

const Navbar = () => {
  return (
    <nav className="py-4 flex justify-between items-center mx-auto">
      <figure className="flex items-center gap-3 text-gray-950">
        <img
          src={appwiseLogo}
          alt="Logo de Appwise Innovations"
          className="w-8"
        />
        <figcaption className="font-bold text-xl">Appwise</figcaption>
      </figure>
      <section>
        <ul className="flex items-center gap-10 font-medium">
          <li>
            <Link
              to="/"
              className="hover:text-gray-600 transition-colors cursor-pointer"
            >
              Inicio
            </Link>
          </li>
          <li>
            <Link
              to="/blog"
              className="hover:text-gray-600 transition-colors cursor-pointer"
            >
              Tendencias
            </Link>
          </li>
          <li>
            <Link
              to="/blog"
              className="hover:text-gray-600 transition-colors cursor-pointer"
            >
              Más populares
            </Link>
          </li>
          <li>
            <Link
              to="/"
              className="hover:text-gray-600 transition-colors cursor-pointer"
            >
              Nosotros
            </Link>
          </li>
          <li>
            <Link
              to="/login"
              className="bg-blue-800 text-white py-2 px-4 rounded-4xl hover:bg-blue-600 transition-colors cursor-pointer"
            >
              Entrar 👋
            </Link>
          </li>
        </ul>
      </section>
    </nav>
  )
}

export default Navbar
