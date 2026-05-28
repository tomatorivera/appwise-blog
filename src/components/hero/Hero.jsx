import HeroTitle from './HeroTitle'
import HeroFilterBar from './HeroFilterBar'

const Hero = () => {
  return (
    <header className="my-3 text-slate-800">
      <nav className="flex gap-3">
        <p>Inicio</p>
        <span>&bull;</span>
        <p className="text-blue-800">Blogs y Articulos</p>
      </nav>

      <HeroTitle />
      <HeroFilterBar />
    </header>
  )
}

export default Hero
