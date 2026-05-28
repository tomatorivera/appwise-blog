import { Link } from 'react-router-dom'

const HeroTitle = () => {
  return (
    <section className="flex justify-between">
      <div>
        <h1 className="text-6xl font-bold text-slate-800 mt-2 mb-5">
          Tu fuente de conocimiento sobre desarrollo web y tecnología.
        </h1>
        <p className="text-xl">
          Artículos, tutoriales y guías escritos por desarrolladores para
          desarrolladores.
        </p>
      </div>
      <div className="w-2/3 grid place-items-center relative">
        <svg
          viewBox="0 0 200 200"
          width="200"
          height="200"
          // className="text-lg tracking-widest animate-spin animatedButton"
          className="text-lg tracking-widest"
        >
          <path
            id="circlePath"
            fill="none"
            d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
          />
          <text>
            <textPath href="#circlePath" startOffset="0%">
              Escribe tu historia •
            </textPath>
            <textPath href="#circlePath" startOffset="50%">
              Comparte tu idea •
            </textPath>
          </text>
        </svg>
        <Link
          className="absolute top-0 left-0 right-0 bottom-0 m-auto w-20 h-20 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer"
          to="/crear"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="50"
            height="50"
            fill="none"
            stroke="white"
            strokeWidth="2"
          >
            <line x1="6" y1="18" x2="18" y2="6" />
            <polyline points="9 6 18 6 18 15" />
          </svg>
        </Link>
      </div>
    </section>
  )
}

export default HeroTitle
